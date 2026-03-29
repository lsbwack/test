function add(a, b) {
  return a + b;
}

const result = add(2, 3);
console.log(`2 + 3 = ${result}`);

if (result !== 5) {
  throw new Error('测试失败：加法结果不正确');
}

console.log('测试通过：简单 JS 运行正常');
