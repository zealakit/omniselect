# Migration guide — omniselect 1.0.0 (engine, no overlay)

Omniselect `1.0.0-beta.3` nổi listbox trên `@zealakit/ui-engine` (quyết định X4) thay vì các adapter `@zealakit/overlay-*` đã phát hành. API của component không đổi; peer dependency, một số re-export và hai hành vi đã thay đổi.

## 1. Install the engine as a peer

```bash
npm i @zealakit/omniselect @zealakit/ui-engine @zealakit/omniselect-react
```

- `@zealakit/omniselect` và `@zealakit/ui-engine` là **peer** (`^1.0.0-beta.3`): cài đặt `@zealakit/ui-engine` một lần cho mỗi ứng dụng để mọi package Zealakit dùng chung một layer stack và một live region.
- **Gỡ bỏ `@zealakit/overlay-*`** nếu omniselect là package duy nhất cần nó. Không còn adapter omniselect nào phụ thuộc vào overlay nữa và không còn `@zealakit/overlay` trong cây phụ thuộc.

## 2. Re-exports that moved

| Before | After |
| --- | --- |
| `DismissReason` re-export từ `@zealakit/overlay-<fw>` | `SelectDismissReason` (bốn lý do riêng của omniselect). `DismissReason` vẫn tồn tại dưới dạng **bí danh đã lỗi thời (deprecated)** của nó, nên `import type { DismissReason }` vẫn biên dịch bình thường |
| `Placement` re-export từ overlay | `Placement` từ `@zealakit/ui-engine/position` (đường dẫn import của bạn không đổi: adapter vẫn re-export kiểu này) |
| Các kiểu `Animation*` | Vẫn được re-export ở nơi từng có, nhưng không prop omniselect nào dùng chúng. Hoạt ảnh thoát chỉ dùng CSS |

## 3. Behaviour changes

- **ID được tạo** có dạng `zealakit-omniselect-N` thay vì `omniselect-N`. `aria-controls` và `aria-activedescendant` vẫn trỏ đúng tới các phần tử tương ứng.
- **Thông báo** (chế độ multiple) đi qua một live region polite duy nhất của engine thay vì một vùng bên trong mỗi Select. Phần tử `data-part="live-region"` vẫn được render nhưng trống và đã lỗi thời; thông báo hiện tự xóa sau 7 giây. Nếu bạn từng tạo kiểu hoặc truy vấn phần tử đó, hãy dừng lại.
- **Escape và nhấn ra ngoài** do layer stack của engine quyết định. Một lần nhấn Escape đóng một layer — Select bên trong Dialog của overlay (khi overlay cũng dùng engine) sẽ đóng trước, và nhấn bên trong Dialog nhưng ngoài Select chỉ đóng Select.
- **Gấp dấu (accent folding)** nay bao gồm cả chữ `đ` tiếng Việt ở mọi nơi (lọc và typeahead), khớp với mọi package Zealakit khác: `"dau"` khớp `"Đậu"`.

## 4. What did not change

- Bề mặt component và prop công khai (`Select.Root/Control/Trigger/Value/Popover/List/Item/…`, `NativeSelect`).
- `closeOnSelect`, `openOnFocus`, `openOnInput`, `selectionBehavior`, `loop`, `matchWidth`, `portal`, `placement`, `offset` và các prop còn lại.
- Hoạt ảnh thoát chỉ dùng CSS: popover được ẩn đồng bộ khi không có hoạt ảnh nào chạy và đợi `animationend`/`transitionend` khi có hoạt ảnh.

## 5. Verify your app

1. `npm ls @zealakit/overlay` không in ra gì.
2. `npm ls @zealakit/ui-engine` chỉ in ra đúng một bản sao.
3. Bàn phím: mở Select, nhấn Escape một lần — chỉ Select đóng lại.
4. Trình đọc màn hình: thao tác thêm/xóa trong multi-select vẫn được thông báo một lần cho mỗi thay đổi.
