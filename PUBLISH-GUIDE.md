# Hướng dẫn Publish lên npmjs.com

## Bước 1: Chuẩn bị tài khoản npm

1. Tạo tài khoản trên [npmjs.com](https://www.npmjs.com/) nếu chưa có
2. Xác thực email của bạn
3. Login vào npm từ terminal:
```bash
npm login
```

## Bước 2: Cấu hình package

1. **Cập nhật package.json:**
   - Thay `@your-username/siu-ui` thành `@username-thực-tế/siu-ui` hoặc `siu-ui-ten-ban`
   - Cập nhật `author`, `repository`, và `homepage` URL
   - Đảm bảo `version` đúng (hiện tại là 1.0.0)

2. **Kiểm tra tên package có sẵn:**
```bash
npm view @your-username/siu-ui
# Hoặc
npm view siu-ui-ten-ban
```

## Bước 3: Build và publish

1. **Build package:**
```bash
npm run build:lib
```

2. **Kiểm tra nội dung sẽ được publish:**
```bash
npm pack --dry-run
```

3. **Publish lần đầu:**
```bash
npm publish --access public
```

## Bước 4: Cập nhật version cho lần publish sau

```bash
# Patch version (1.0.0 -> 1.0.1)
npm version patch

# Minor version (1.0.0 -> 1.1.0)  
npm version minor

# Major version (1.0.0 -> 2.0.0)
npm version major

# Sau đó publish
npm publish
```

## Bước 5: Sử dụng package

Sau khi publish thành công, người dùng có thể cài đặt:

```bash
npm install @your-username/siu-ui
```

Và sử dụng:

```tsx
import { Button, Alert, ColorPicker } from '@your-username/siu-ui';
import '@your-username/siu-ui/styles';

function App() {
  return (
    <div>
      <Alert color="success">Package published successfully!</Alert>
      <Button onClick={() => console.log('Hello from SIU UI!')}>
        Click me
      </Button>
      <ColorPicker onColorChange={(color) => console.log(color)} />
    </div>
  );
}
```

## Tips quan trọng:

1. **Tên package phải unique** trên npm registry
2. **Kiểm tra lại exports** trong package.json
3. **Test package locally** trước khi publish:
   ```bash
   npm pack
   # Tạo ra file .tgz, có thể test install từ file này
   ```
4. **Sử dụng npm scripts**:
   - `npm run build:lib` - Build package
   - `npm run publish:npm` - Publish với access public

## Troubleshooting:

- **Lỗi "package name taken"**: Đổi tên package hoặc dùng scoped name
- **Lỗi "need to auth"**: Chạy `npm login` lại
- **Lỗi "must be scoped"**: Thêm `--access public` vào lệnh publish

## Files structure sau khi build:

```
dist/
├── index.js          # ES modules entry
├── index.cjs         # CommonJS entry  
├── index.d.ts        # TypeScript definitions
├── *.js              # Individual component ES modules
├── *.cjs             # Individual component CommonJS
├── siu-ui.css        # Compiled styles
└── README.md         # Package documentation
```
