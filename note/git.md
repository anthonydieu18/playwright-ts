# GitHub Multi-Account + SSH — Troubleshooting Note

## 1. Problem

Khi push:

```bash
git push -u origin main
```

gặp:

```text
ERROR: Permission to anthonydieu18/playwright-ts.git denied to pddieu168.
fatal: Could not read from remote repository.
```

### Ý nghĩa

Repo thuộc:

```text
anthonydieu18
```

nhưng SSH đang authenticate bằng account:

```text
pddieu168
```

=> **Wrong GitHub account / wrong SSH key**

---

# 2. Kiểm tra SSH keys

```bash
ls -la ~/.ssh
```

Ví dụ có:

```text
id_rsa
id_rsa_anthonydieu18
id_rsa_daviddieu
id_rsa_dieudavid188
id_rsa_phuongknguyen
```

Không cần xóa key.

---

# 3. Kiểm tra SSH config

File:

```bash
~/.ssh/config
```

Ví dụ:

```ssh
Host github-anthonydieu18
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_rsa_anthonydieu18

Host github-dieudavid188
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_rsa_dieudavid188
```

### Quan trọng

`Host github-anthonydieu18` là **SSH alias**.

Nó KHÔNG giống:

```text
github.com
```

Do đó:

```text
git@github.com
```

có thể dùng key mặc định.

Trong khi:

```text
git@github-anthonydieu18
```

sẽ dùng:

```text
~/.ssh/id_rsa_anthonydieu18
```

---

# 4. Test đúng account

Chạy:

```bash
ssh -T git@github-anthonydieu18
```

Expected:

```text
Hi anthonydieu18! You've successfully authenticated,
but GitHub does not provide shell access.
```

Nếu thấy:

```text
Hi pddieu168!
```

=> đang dùng sai SSH key/account.

---

# 5. Kiểm tra Git remote

```bash
git remote -v
```

Nếu đang là:

```text
origin  git@github.com:anthonydieu18/playwright-ts.git
```

thì repo đang sử dụng `github.com` mặc định.

---

# 6. FIX

Đổi remote sang SSH alias:

```bash
git remote set-url origin git@github-anthonydieu18:anthonydieu18/playwright-ts.git
```

Kiểm tra:

```bash
git remote -v
```

Expected:

```text
origin  git@github-anthonydieu18:anthonydieu18/playwright-ts.git (fetch)
origin  git@github-anthonydieu18:anthonydieu18/playwright-ts.git (push)
```

Test:

```bash
ssh -T git@github-anthonydieu18
```

Sau đó:

```bash
git push -u origin main
```

---

# 7. Mental Model

Nhớ flow này:

```text
git push
   |
   v
origin URL
   |
   v
git@github-anthonydieu18
   |
   v
~/.ssh/config
   |
   v
Host github-anthonydieu18
   |
   +---- HostName github.com
   |
   +---- IdentityFile ~/.ssh/id_rsa_anthonydieu18
   |
   v
GitHub
   |
   v
anthonydieu18
```

### Không dùng:

```bash
git@github.com:anthonydieu18/repo.git
```

nếu máy có nhiều GitHub accounts và cần chọn SSH key riêng.

### Dùng:

```bash
git@github-anthonydieu18:anthonydieu18/repo.git
```

---

# 8. Template cho repo mới

Nếu repo thuộc `anthonydieu18`:

```bash
git remote add origin git@github-anthonydieu18:anthonydieu18/REPO_NAME.git
```

Sau đó:

```bash
git branch -M main
git push -u origin main
```

---

# 9. Quick Troubleshooting

### Permission denied to WRONG_USER

```text
Permission to OWNER/REPO denied to WRONG_USER
```

→ Kiểm tra:

```bash
git remote -v
```

→ Kiểm tra:

```bash
cat ~/.ssh/config
```

→ Test:

```bash
ssh -T git@github-ALIAS
```

→ Đổi remote:

```bash
git remote set-url origin git@github-ALIAS:OWNER/REPO.git
```

→ Push:

```bash
git push -u origin main
```

---

## Key takeaway

**GitHub repo owner ≠ SSH authenticated user**

Ví dụ:

```text
Repo:
anthonydieu18/playwright-ts

SSH user:
pddieu168

❌ Permission denied
```

Phải đảm bảo:

```text
Repo:
anthonydieu18/playwright-ts

SSH key:
id_rsa_anthonydieu18

GitHub account:
anthonydieu18

✅ Push successful
```

### 3 lệnh quan trọng nhất cần nhớ

```bash
git remote -v
```

```bash
ssh -T git@github-anthonydieu18
```

```bash
git remote set-url origin git@github-anthonydieu18:anthonydieu18/playwright-ts.git
```
