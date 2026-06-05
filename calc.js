function calc( a, b, opp ) {
  switch ( opp ) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return a / b;
  }
}

console.log( calc( 10, 5, "+" ) );
console.log( calc( 10, 5, "-" ) );
console.log( calc( 10, 5, "*" ) );
console.log( calc( 10, 5, "/" ) );