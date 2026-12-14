const arrVALUE: number[] = [34, 66, 26, 37, 11, 86];

let valTOTALA: number = 0;
let valAVGA: number = 0;

arrVALUE.forEach(function (val) {
  console.log(val);
  valTOTALA += val;
  return valTOTALA;
});
valAVGA = valTOTALA / arrVALUE.length;
console.log(valAVGA);

let valTOTAL: number = 0;
let valAVG: number = 0;
arrVALUE.forEach((val) => {
  valTOTAL += val;
});
valAVG = valTOTAL / arrVALUE.length;

console.log(valAVG);

const arrValDiv: number[] = arrVALUE.map((values) => {
  return values / 2;
});

console.log(arrValDiv);

const arrFilter: number[] = arrValDiv.filter((value) => {
  return value < 30;
});
console.log(arrFilter);

const Divisions = (a: number, b: number): number => {
  return a * b;
};

function funDivion(varA: number, varB: number, callbackVAR: any): number {
  const nilaiA: number = varA;
  const nilaiB: number = varB;

  const nilaiDIV: number = callbackVAR(nilaiA, nilaiB);

  return nilaiDIV;
}

console.log(funDivion(5, 5, Divisions));

function restParam(...value: number[]) {
  let valTOT: number = 0;
  for (const valRSP of value) {
    valTOT += valRSP;
  }
  return valTOT;
}

console.log(restParam(5, 5, 19, 29));

interface idINTCARS {
  codeCAR: string;
  nameCAR: string;
  stockCAR: number;
}

const idCAR: idINTCARS = {
  codeCAR: "0001",
  nameCAR: "Toyota",
  stockCAR: 15,
};

console.log(idCAR.codeCAR);
console.log(idCAR["nameCAR"]);

const idCARS: idINTCARS[] = [
  {
    codeCAR: "0001",
    nameCAR: "Toyota",
    stockCAR: 15,
  },
  {
    codeCAR: "0002",
    nameCAR: "Honda",
    stockCAR: 5,
  },
  {
    codeCAR: "0003",
    nameCAR: "Nissan",
    stockCAR: 25,
  },
];

console.log(idCARS[2].codeCAR);

//classs

class clsMOTO {
  codeMOTO: string;
  nameMOTO: string;
  stockMOTO: number;

  constructor(_code: string, _name: string, _stock: number) {
    this.codeMOTO = _code;
    this.nameMOTO = _name;
    this.stockMOTO = _stock;
  }

  display = () => {};
}
