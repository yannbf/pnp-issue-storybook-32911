const postInstall = async () => {
  const vitestPostInstall = await import('../../../../open-source/storybook/code/addons/vitest/dist/postinstall.js');
  await vitestPostInstall.default({
    packageManager: 'npm',
    cwd: process.cwd(),
    configDir: '.storybook',
  });
}

postInstall();