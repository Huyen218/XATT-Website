XATT WEBSITE - QUAN LY PLAYLIST CHUNG

Cach them nhac (chi chu website / nguoi co quyen sua GitHub moi cap nhat duoc):
1. Tao thu muc: public/music/tracks
2. Copy file MP3 vao thu muc tracks.
3. Mo public/music/playlist.json va them thong tin bai hat theo mau:

{
  "tracks": [
    {
      "title": "Ten bai hat",
      "artist": "Ten nghe si",
      "src": "music/tracks/ten-bai-hat.mp3"
    }
  ]
}

4. Neu co nhieu bai, them cac object, ngan cach bang dau phay.
5. Chay npm run build de kiem tra, sau do git add, git commit va git push.
6. Vercel tu dong deploy. Tat ca khach truy cap website se thay cung playlist va co the nghe.

Luu y:
- File nhac phai nam trong public/music/tracks va src trong JSON phai dung ten file.
- Nen dung MP3 de tuong thich tot tren trinh duyet va nen toi uu dung luong.
- Khach truy cap chi co nut nghe/dung, chuyen bai va chinh am luong; khong co chuc nang upload/xoa/sua playlist.
- Trinh duyet khong cho tu dong phat tieng khi chua co tuong tac. Khach can bam Play de bat dau nghe.
- Chi su dung nhac ban co quyen su dung/phat cong khai.
