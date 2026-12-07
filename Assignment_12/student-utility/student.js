function formatIntro(name,course){
  return "Hello! "+name+" Welcome to "+course+" Learning";
}
function calculatePerc(obt,total){
  return (obt/total)*100;
}
module.exports={
    formatIntro,
    calculatePerc
};