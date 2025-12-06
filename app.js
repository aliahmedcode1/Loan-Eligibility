var salary = +prompt("Enter your salary");
var creditScore = +prompt("Enter your credit score");

if (salary >= 50000 && creditScore >= 700) {
    console.log('Loan Approved');
    
}else if (salary >= 50000 || creditScore >= 700) {
    console.log('loan Pending');

}else if (salary < 50000 && creditScore < 700) {
    console.log('Loan Denied');
}