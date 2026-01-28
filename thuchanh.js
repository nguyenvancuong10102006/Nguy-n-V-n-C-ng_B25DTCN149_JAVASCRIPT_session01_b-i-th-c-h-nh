let num1 = prompt("Tên sách:").trim().toUpperCase();
let num2 = prompt("Tên tác giả").toUpperCase();
let num3 = Number(prompt("Năm xuất bản"));
let num4 = Number(prompt("Giá tiền một cuốn: "));
let num5 = Number(prompt("Số lượng nhập kho"));
let id = num2.slice(0, 3) + num3 + 123;
let tuoiSach = 2026 - num3;
let giaTri = num4 * num5;
let ngauNhien = Math.floor(Math.random() * 10) + 1;
console.log(`
    ----PHIẾU NHẬP KHO----
       Mã sách: ${id}
       Tên sách: ${num1}
       Tác giả:${num2}
       Năm xuất bản:${num3}
       Tuổi sách: ${tuoiSach}
       Tổng giá trị: ${giaTri} VNĐ
       Ngăn kệ gợi ý: Kệ số ${ngauNhien}`);
