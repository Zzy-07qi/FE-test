/**
 * 对比新旧商品列表，返回新增、删除和修改的数据
 * @param {Object[]} oldList 
 * @param {Object[]} newList
 * @return {Object} { add: [], remove: [], update: [] }
 */
function diffGoods(oldList, newList) {
  // 在这里编写你的答案

}

// 测试用例
const oldList = [
  { id: 1, name: '苹果', price: 5 },
  { id: 2, name: '香蕉', price: 3 }
];

const newList = [
  { id: 1, name: '苹果', price: 6 },
  { id: 3, name: '西瓜', price: 8 }
];

 console.log(diffGoods(oldList, newList));
/*
{
  add: [
    { id: 3, name: '西瓜', price: 8 }
  ],
  remove: [
    { id: 2, name: '香蕉', price: 3 }
  ],
  update: [
    {
      id: 1,
      changes: {
        price: {
          before: 5,
          after: 6
        }
      }
    }
  ]
}*/