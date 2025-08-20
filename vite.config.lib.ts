import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: {
        index: './src/components/index.ts',
        // Individual components
        Alert: './src/components/Alert/Alert.tsx',
        Avatar: './src/components/Avatar/Avatar.tsx',
        AvatarGroup: './src/components/Avatar/AvatarGroup.tsx',
        Badge: './src/components/Badge/Badge.tsx',
        Breadcrumb: './src/components/Breadcrumb/Breadcrumb.tsx',
        Button: './src/components/Button/Button.tsx',
        Card: './src/components/Card/Card.tsx',
        Code: './src/components/Code/index.ts',
        ColorPicker: './src/components/ColorPicker/ColorPicker.tsx',
        Container: './src/components/Layout/Container.tsx',
        Drawer: './src/components/Drawer/Drawer.tsx',
        Dropdown: './src/components/Dropdown/Dropdown.tsx',
        Grid: './src/components/Layout/Grid.tsx',
        Icon: './src/components/Icon/Icon.tsx',
        Input: './src/components/Form/Input.tsx',
        List: './src/components/List/List.tsx',
        Modal: './src/components/Modal/Modal.tsx',
        Pagination: './src/components/Pagination/Pagination.tsx',
        Progress: './src/components/Progress/Progress.tsx',
        Skeleton: './src/components/Skeleton/Skeleton.tsx',
        Tabs: './src/components/Tabs/Tabs.tsx',
        Tag: './src/components/Tag/Tag.tsx',
        TextEditor: './src/components/TextEditor/TextEditor.tsx',
        Toast: './src/components/Toast/index.ts',
        Tooltip: './src/components/Tooltip/Tooltip.tsx',
        Accordion: './src/components/Accordion/Accordion.tsx'
      },
      name: 'SiuUI',
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'react/jsx-runtime'
        }
      }
    }
  }
})
