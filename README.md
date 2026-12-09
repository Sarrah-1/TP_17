# TP 17 – Comparaison de JSON, XML et Protobuf avec Node.js

## Présentation

Ce TP consiste à comparer trois formats de sérialisation de données (JSON, XML et Protocol Buffers) à partir d'une liste d'employés, en utilisant Node.js.

## Objectifs

- Comprendre la sérialisation et la désérialisation.
- Manipuler les formats JSON, XML et Protobuf.
- Générer les fichiers correspondants.
- Comparer leurs tailles et leurs temps d'encodage et de décodage.
- Comprendre l'intérêt de Protobuf dans les communications gRPC.
  
## Installation et exécution

Prérequis : Node.js et npm installés. Utiliser une version de Node.js compatible avec les dépendances du projet.

Dans le dossier du projet, installer les dépendances :

```bash
npm install
```

Lancer le programme :

```bash
node index.js
```

Pour initialiser le projet à partir de zéro :

```bash
mkdir json-xml-protobuf-lab
cd json-xml-protobuf-lab
npm init -y
npm install xml-js protobufjs
```

Il faut ensuite créer les fichiers `employee.proto` et `index.js` avant de lancer le programme.

## Structure du projet

```text
json-xml-protobuf-lab/
├── employee.proto
├── index.js
├── package.json
├── package-lock.json
├── README.md
├── data.json
├── data.xml
└── data.proto
```

Le dossier `node_modules/` est créé par npm et ne doit pas être publié sur GitHub.

- `employee.proto` : schéma Protobuf définissant les messages Employee et Employees.
- `index.js` : programme principal de sérialisation, désérialisation et mesure des performances.
- `data.json` : fichier JSON généré.
- `data.xml` : fichier XML généré.
- `data.proto` : fichier binaire Protobuf généré (nom utilisé dans le sujet, à distinguer du schéma `employee.proto`).

## Données utilisées

| ID | Nom | Salaire |
|---:|---|---:|
| 1 | Sara | 90 000 |
| 2 | Kamal | 22 000 |
| 3 | Imane | 23 000 |

## Fonctionnement

1. Charger le schéma Protobuf.
2. Créer la liste des employés.
3. Sérialiser les données en JSON, XML et Protobuf.
4. Décoder les trois formats et mesurer les temps de traitement.
5. Sauvegarder les données dans trois fichiers.
6. Mesurer et comparer les tailles des fichiers.

## Résultats obtenus

| Format | Taille (octets) | Encodage (ms) | Décodage (ms) |
|---|---:|---:|---:|
| JSON | 130 | 0.027 | 0.014 |
| XML | 227 | 0.534 | 1.807 |
| Protobuf | 44 | 0.436 | 0.946 |

Ces résultats correspondent aux valeurs affichées dans le terminal lors de l'exécution du TP. Les temps peuvent varier selon la machine, les données et les conditions d'exécution.

<img width="1630" height="648" alt="image" src="https://github.com/user-attachments/assets/17f01fdb-7e48-459c-8fb9-410d7f832bcb" />


## Analyse des résultats

- **JSON** présente les temps d'encodage et de décodage les plus faibles dans cette expérience.
- **XML** produit le fichier le plus volumineux et présente les temps de traitement les plus élevés.
- **Protobuf** produit le fichier le plus compact (44 octets), soit environ 66 % de moins que JSON et 81 % de moins que XML, d'après les tailles affichées.

Les mesures portent sur trois employés et une seule exécution. Elles ne permettent pas de généraliser les performances des formats. De plus, la représentation JavaScript obtenue après décodage XML peut différer de celle des deux autres formats.

## Conclusion

Ce TP montre que JSON, XML et Protobuf possèdent des caractéristiques différentes. JSON se distingue par sa simplicité et sa rapidité dans notre test, tandis que XML utilise une représentation textuelle plus volumineuse. Protobuf se distingue par sa compacité grâce à son encodage binaire.

Protobuf est donc particulièrement intéressant pour les communications distribuées et les architectures gRPC lorsque la réduction du volume des données échangées est importante.
