const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const patchedSkiaContainerWeb = path.resolve(
  __dirname,
  'src/core/skia/web/Container.web.js',
);
const skiaWebProxy = path.resolve(__dirname, 'src/core/skia/web/SkiaProxy.ts');

const { assetExts, sourceExts } = config.resolver;

config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer/expo'),
};

config.resolver = {
  ...config.resolver,
  assetExts: assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: [...sourceExts, 'svg'],
};

const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web') {
    const origin = context.originModulePath ?? '';
    const fromSkiaSksg =
      origin.includes('react-native-skia') && origin.includes(`${path.sep}sksg${path.sep}`);
    if (fromSkiaSksg && (moduleName === './Container' || moduleName.endsWith('/Container'))) {
      return { type: 'sourceFile', filePath: patchedSkiaContainerWeb };
    }
  }

  let resolved;
  if (defaultResolveRequest) {
    resolved = defaultResolveRequest(context, moduleName, platform);
  } else {
    resolved = context.resolveRequest(context, moduleName, platform);
  }

  if (
    platform === 'web' &&
    resolved?.type === 'sourceFile' &&
    typeof resolved.filePath === 'string' &&
    resolved.filePath.includes(`${path.sep}Skia.web.js`)
  ) {
    return { type: 'sourceFile', filePath: skiaWebProxy };
  }

  return resolved;
};

module.exports = config;