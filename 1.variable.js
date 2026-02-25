const accoundId = 123323;
let accountName = "accountname";
var accountDetail = "abc";
kuch = "kuch b";
//if we just define and dont provide value it will define this as undefine
let accountState;
// accountId =009. cant change const
console.log(accoundId);
accountName = "name of account";
accountDetail = "cdef";
kuch = "kuch b ni ";
/*
Try to not use var due to its issue in block and functional scope
*/
console.table([accoundId, accountDetail, accountName, kuch]);
