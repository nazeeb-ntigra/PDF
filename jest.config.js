module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    // Mock static assets (SVG, images)
    '\\.(svg|jpg|jpeg|png|gif|webp|avif|ico)$': '<rootDir>/__mocks__/fileMock.js',
    // Handle CSS imports (optional, for Tailwind etc.)
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  setupFilesAfterEnv: ['<rootDir>/node_modules/@testing-library/jest-dom/dist/index.js'],
}; 