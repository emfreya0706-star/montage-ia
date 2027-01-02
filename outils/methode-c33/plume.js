// Écriture liée de B4. Les coordonnées sont celles de l’étude agrandie de la pose 156.
// On dessine le plein et le délié ensemble. Un trait d’épaisseur fixe bouche les boucles.
function tracerMot(c, encre, matrice) {
  c.save();
  c.transform(...matrice);
  c.fillStyle = encre;
  c.beginPath();
  // Le C se rétrécit au contact de la première boucle.
  c.moveTo(240, 454);
  c.bezierCurveTo(276, 368, 171, 366, 129, 462);
  c.bezierCurveTo(79, 552, 72, 623, 130, 651);
  c.bezierCurveTo(175, 670, 217, 620, 265, 564);
  c.bezierCurveTo(196, 608, 145, 659, 116, 618);
  c.bezierCurveTo(81, 551, 200, 395, 220, 412);
  c.bezierCurveTo(229, 418, 210, 446, 220, 449);
  c.closePath();

  // Dessiner deux fois le même geste, avec une légère différence de pente et de hauteur.
  function o(dx, dy, pente) {
    c.save();
    c.transform(1, 0, pente, 1, dx - pente * 500, dy);
    c.moveTo(303, 419);
    c.bezierCurveTo(270, 431, 243, 481, 261, 519);
    c.bezierCurveTo(262, 543, 225, 602, 266, 621);
    c.bezierCurveTo(297, 633, 295, 584, 314, 557);
    c.bezierCurveTo(334, 512, 341, 475, 339, 441);
    c.bezierCurveTo(357, 399, 309, 391, 303, 419);
    c.closePath();
    // Contreforme. La liaison est ajoutée par-dessus après la découpe.
    c.moveTo(317, 451);
    c.bezierCurveTo(306, 490, 258, 565, 267, 600);
    c.bezierCurveTo(275, 611, 288, 570, 301, 539);
    c.bezierCurveTo(318, 484, 327, 449, 317, 451);
    c.closePath();
    c.restore();
  }
  o(0, 0, 0);
  o(110, -13, -.037);
  c.fill('evenodd');

  c.beginPath();
  for(const dx of [0,110]) {
    c.save();
    c.translate(dx, dx ? -13 : 0);
    c.moveTo(263, 500);
    c.bezierCurveTo(306, 573, 370, 527, 407, 511);
    c.bezierCurveTo(382, 553, 288, 593, 260, 522);
    c.closePath();
    c.restore();
  }
  c.fill();

  // La hampe du l monte devant la ligne blanche puis revient sur la ligne de base.
  c.beginPath();
  c.moveTo(478, 525);
  c.bezierCurveTo(465, 453, 500, 322, 518, 245);
  c.bezierCurveTo(542, 151, 587, 61, 598, 59);
  c.quadraticCurveTo(630, 48, 624, 73);
  c.bezierCurveTo(602, 182, 527, 364, 502, 457);
  c.bezierCurveTo(469, 674, 585, 558, 629, 503);
  c.bezierCurveTo(551, 648, 478, 616, 478, 525);
  c.closePath();
  c.moveTo(519, 353);
  c.bezierCurveTo(531, 282, 570, 132, 604, 98);
  c.bezierCurveTo(583, 179, 535, 307, 519, 353);
  c.closePath();
  c.moveTo(489, 398);
  c.bezierCurveTo(483, 360, 516, 272, 523, 232);
  c.quadraticCurveTo(504, 331, 489, 398);
  c.fill('evenodd');
  c.restore();
}
