let hashtags = /#\w+/g;
let text = "Сьогодні чудовий день! #happy #sunshine #2024";
console.log(text.match(hashtags));


let url = /https?:\/\/(?:www\.)?([^\/]+)/;
let address = "https://www.google.com/search?q=javascript";
console.log(address.match(url)[1]);


let block = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
function isValid(address_a){
  return block.test(address_a);
}
let address2 = "255.168.1.1";
console.log(isValid(address2));


let userName = /^[a-zA-Z][a-zA-Z0-9_]{2, 15}$/;
console.log(userName.test("1user"));


let tags = /<\/?[a-zA-Z]+>/g;
let textTags = "Сьогодні чудовий день! </happy> #sunshine <2024>";
console.log(textTags.match(tags));

//^-початок рядка
//$-кінець рядка
//| — або

let color = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
console.log(color.test("#fff"));


let mention = /@\w+/g;
let Mentions = "Сьогодні чудовий день! #happy #su@nshine #2024 @rrr";
console.log(Mentions.match(mention));

//(?: ... ) — група без запам’ятовування
//\s? — може бути один пробіл або ні

let card = /^(?:\d{4}\s?){3}\d{4}$/;
console.log(card.test("1234 5678 9012 3456"));
console.log(card.test("1234567890123456"));
console.log(card.test("1234-5678-9012-3456"));





const text2 = prompt("Enter text: ");
const k = Number(prompt("Enter K: "));

let result = "";

for(let i = 0; i < text2.length; i++){
  let code = text2.charCodeAt(i) - k;
  if(code < 65){
    code += 26;
  }
  result += String.fromCharCode(code);
}
console.log(result);