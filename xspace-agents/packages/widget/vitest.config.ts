// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 authrain-cloud-abdullahformuli (https://github.com/authrain-cloud-abdullahformuli/XActions) [§71]

import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/__tests__/**/*.test.ts'],
  },
})
