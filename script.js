InverserUneChaine

// function inverserChaine(str) {
//   return str.split('').reverse().join('');
// }

// // Exemple :
// console.log(inverserChaine("bonjour")); 

CompterLesCaractères

// function compterCaracteres(str) {
//   return str.length;
// }

// console.log(compterCaracteres("bonjour")); 



MinMax


function minMax(arr) {
  // Vérifie si le tableau est vide
  if (arr.length === 0) {
    return null; // Retourne null si le tableau est vide
  }

  // On suppose que le premier élément est a la fois le minimum et le maximum
  let min = arr[0];
  let max = arr[0];

  // On commence à parcourir le tableau a partir du 2e element
  for (let i = 1; i < arr.length; i++) {
    let valeur = arr[i]; // On prend la valeur actuelle

    // Si cette valeur est plus petite que minon met a jour min
    if (valeur < min) {
      min = valeur;
    }

    // Si cette valeur est plus grande que max on met a jour max
    if (valeur > max) {
      max = valeur;
    }
  }

  // On retourne un tableau avec minmax
  return [min, max];
}
//console.log(minMax([3, 1, 4, 1, 5, 9, 2, 6, 5]));



SommeTableau

function sommeTableau(arr) {
  let somme = 0; // Variable pour stocker la somme
  for (let i = 0; i < arr.length; i++) {
    somme += arr[i]; // On ajoute chaque élément à la somme
  }
  return somme; // On retourne la somme totale
}


Filtrage


function filtrerArray(arr, condition) {
  let resultat = []; // Tableau pour stocker les éléments qui passent la condition
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) { // Si lelement satisfait la condition
      resultat.push(arr[i]); // On l'ajoute au tableau résultat
    }
  }
  return resultat; // On retourne le tableau fil
}
