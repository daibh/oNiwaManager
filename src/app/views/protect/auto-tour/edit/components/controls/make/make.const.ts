const script = `// Sử dụng tham chiếu thông qua arguments.
// Ví dụ: Script này sẽ nhận 2 tham số arg1 và arg2
// sau đó trả về tổng của 2 tham số đó.
const { arg1, arg2 } = arguments;
return arg1 + arg2;
`;
const argument = `Cách nhau bởi dấu phẩy`;
const to = `Nếu không có biến nhận kết quả, nhập $void`;
export const placeholders: { [key: string]: string } = { script, arguments: argument, to };