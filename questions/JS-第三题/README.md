## JS第三题-商品列表 diff 对比函数

#### 实现函数`diffGoods`，需求:

1. **add 新增**：id 在 newList 存在，oldList 不存在的商品对象
2. **remove 删除**：id 在 oldList 存在，newList 不存在的商品对象
3. **update 修改**：id 两边都存在，但是字段值不一样； 
   1. update 每一项结构：`{ id, changes: { 字段名: { before:旧值, after:新值 } } }`
   2. ⚠️ 只有存在字段变更时，才推入 update 数组；没有任何字段变化，不进 update
4. 返回格式：`{ add: [], remove: [], update: [] }`



#### 测试用例

```
const oldList = [
  { id: 1, name: '苹果', price: 5 },
  { id: 2, name: '香蕉', price: 3 }
]

const newList = [
  { id: 1, name: '苹果', price: 6 },
  { id: 3, name: '西瓜', price: 8 }
]
```

预期输出：
```
console.log(diffGoods(oldList, newList))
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
}
```
