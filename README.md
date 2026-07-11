# DocuLock

DocuLock la du an notarize tai lieu tren blockchain Sui. He thong gom 2 phan:

- `doculock`: smart contract Move luu hash tai lieu on-chain.
- `doculock-fe`: ung dung web Next.js de notarize va verify tai lieu.

## Tinh nang chinh

- Bam SHA-256 file ngay tren trinh duyet.
- Ghi proof (hash, ten file, thoi gian tao) len Sui qua ham `create_document`.
- Tra ve `objectId` va `digest` giao dich de theo doi.
- Xac minh tai lieu bang cach bam lai file va so sanh voi hash da luu on-chain.

## Tech stack

### Blockchain / Smart contract (`doculock`)

| Cong nghe | Vai tro |
| --- | --- |
| [Sui](https://sui.io) (testnet) | Blockchain luu proof tai lieu on-chain |
| [Move](https://docs.sui.io/concepts/sui-move-concepts) (edition `2024.beta`) | Ngon ngu smart contract |
| Sui Framework | Dependency on-chain (`framework/testnet`) |
| Sui CLI | Build, test, publish Move package |

### Frontend (`doculock-fe`)

| Cong nghe | Vai tro |
| --- | --- |
| [Next.js](https://nextjs.org) 16 (App Router) | Framework web |
| [React](https://react.dev) 19 | UI library |
| [TypeScript](https://www.typescriptlang.org) 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) 4 | Styling |
| [`@mysten/dapp-kit`](https://sdk.mystenlabs.com/dapp-kit) | Ket noi vi Sui, ky/thuc thi giao dich |
| [`@mysten/sui`](https://sdk.mystenlabs.com/typescript) | Sui SDK (Transaction, client) |
| [`@tanstack/react-query`](https://tanstack.com/query) 5 | Cache/state cho dapp-kit |
| Web Crypto API (`SubtleCrypto`) | Bam SHA-256 file tren trinh duyet |

## Cau truc thu muc

```text
.
|-- doculock/       # Move package (smart contract)
|   |-- Move.toml
|   `-- sources/doculock.move
|-- doculock-fe/    # Next.js frontend
|   |-- app/
|   `-- lib/sui.ts
`-- README.md
```

## Yeu cau

- Node.js 18+ (khuyen nghi Node.js 20+)
- npm
- Sui CLI (de build/test/publish Move package)
- Vi Sui tuong thich voi `@mysten/dapp-kit` (Sui Wallet, Suiet, ...)

## 1) Smart contract (`doculock`)

### File quan trong

- `doculock/Move.toml`: cau hinh package Move.
- `doculock/sources/doculock.move`: module `doculock::doculock`.

### Build package

```bash
cd doculock
sui move build
```

### Publish package (testnet)

```bash
cd doculock
sui client publish --gas-budget 100000000
```

Sau khi publish, luu lai `PackageID` de cau hinh cho frontend.

## 2) Frontend (`doculock-fe`)

### Cai dat

```bash
cd doculock-fe
npm install
```

### Cau hinh bien moi truong

Tao file `doculock-fe/.env.local`:

```bash
NEXT_PUBLIC_PACKAGE_ID=<PACKAGE_ID_DA_PUBLISH>
NEXT_PUBLIC_SUI_NETWORK=testnet
```

> `NEXT_PUBLIC_PACKAGE_ID` bat buoc phai thay bang Package ID that. Neu de mac dinh `YOUR_PACKAGE_ID` thi app se bao loi khi notarize.

### Chay local

```bash
cd doculock-fe
npm run dev
```

Mo [http://localhost:3000](http://localhost:3000)

## Quy trinh su dung

1. Ket noi vi Sui tren trang chinh.
2. Upload file de notarize.
3. Ky giao dich de goi ham `create_document`.
4. Nhan ket qua gom `digest` va `objectId`.
5. Sang trang `/verify`, nhap `objectId` va upload lai file.
6. He thong so sanh hash local voi hash on-chain de ket luan trung khop/khong trung khop.

## Ghi chu

- Du an hien dang huong den `testnet`.
- Smart contract co truong `walrus_blob_id`, hien frontend dang gui gia tri `null`.
- Neu can deploy mainnet, cap nhat `NEXT_PUBLIC_SUI_NETWORK` va publish package tuong ung.
