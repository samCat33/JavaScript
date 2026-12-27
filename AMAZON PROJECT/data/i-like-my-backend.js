const xhr = new XMLHttpRequest();

function printResponse(){
  console.log(xhr.response);
}

xhr.addEventListener('load', printResponse);

xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();
