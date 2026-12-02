//soal 1
const we = {
  are: {
    the: {
      best: "Koda",
    },
  },
};

//soal 2
const hello = {
  world: "Hello World",
};

//soal 3
const obj = {
  str: [
    "item 0",
    "item 1",
    "item 2",
    [
      "subitem 0",
      [
        "nested 0",
        "nested 1",
        {
          man: [
            {
              tech: {
                academy: "tech academy",
              },
            },
          ],
        },
      ],
    ],
  ],
};

//soal 4
const my = [
  {
    favourite: ["pisang", "nanas", "semangka", { fruit: { is: "Apple" } }],
  },
];

//soal 5
const num = {
  first: [0, 30],
  second: [0, 0, 2],
};

console.log(we.are.the.best);
console.log(hello.world);
console.log(obj.str[3][1][2].man[0].tech.academy);
console.log(my[0].favourite[3].fruit.is);
console.log(num.first[1] + num.second[2]);
