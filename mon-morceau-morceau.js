setcpm(114 / 4);

function randomKick() {
    let kickArray = [
        "<~ [bd!4]!54>",
        "<~ [bd!6]>",
        "<[bd] ~ [bd!4]>",
        "bd~ bd ~ bd",
    ];
    let chosenKick = kickArray[Math.floor(Math.random() * kickArray.length)];
    return s(chosenKick).gain(0.27);
}

function randomSnareMotifs() {
    let snareMotifsArray = [
        "~ sd ~ sd",
        "[~ sd ~ sd] [sd ~ ~ sd]",
        "sd sd sd sd",
        "sd sd ~ ~",
    ];
    let chosenSnare =
        snareMotifsArray[Math.floor(Math.random() * snareMotifsArray.length)];
    return s(chosenSnare).gain(0.36);
}

function randomPedal() {
    let pedalHatMotifsArray = [
        "<[hh]!4>",
        "hh hh ~ hh",
        "[hh hh hh hh] ~ [hh hh hh hh]",
        "hh hh ~ ~",
    ];
    let chosenPedal =
        pedalHatMotifsArray[
            Math.floor(Math.random() * pedalHatMotifsArray.length)
        ];
    return s(chosenPedal).gain(0.36);
}

function randomBass() {
    let bassArray = [
        "eb1 ~ eb1 eb1 ~ c2 bb1 ~ ab1 ~ ab1 ~ ~ ~ eb1 ab1",
        "eb1 ~  bb1 ~ ab1 f1 f1 f1 db2 db2 c2 ~ ~ ~",
        "~ ~ ~ ab1 fb1 db2 bb1 a2 a2 c1",
        "bb1 ~ ~ bb1  c2 bb1 eb1 ~ eb1",
    ];
    let chosenbass = bassArray[Math.floor(Math.random() * bassArray.length)];
    return s(chosenbass).s("gm_synth_bass_2").gain(0.27);
}

function randomHihat() {
    let hihatArray = [
        "<[hh]!4>",
        "hh hh ~ hh",
        "[hh hh hh hh] ~ [hh hh hh hh]",
        "hh hh ~ ~",
        "[hh ~ hh oh] [hh hh ~ hh]",
        "<hh*4 [hh ~ oh hh]>",
        "~ hh ~ [hh hh]",
    ];
    let chosenHihat = hihatArray[Math.floor(Math.random() * hihatArray.length)];
    return s(chosenHihat).gain(0.32);
}

function randomTrumpet() {
    let trumpetArray = [
        "~ ~ [eb4 g4] ~",
        "bb4 ~ [ab4 g4] f4",
        "~ [eb5 db5] bb4 ~",
        "<~ bb4 [c5 eb5] ~>",
    ];
    let chosenTrumpet =
        trumpetArray[Math.floor(Math.random() * trumpetArray.length)];
    return note(chosenTrumpet).s("gm_trumpet").gain(0.28);
}

function randomVibraphone() {
    let vibraphoneArray = [
        "[eb4,g4,bb4] ~ ~ [f4,ab4,c5]",
        "~ [ab4,c5,eb5] ~ ~",
        "[g4,bb4,d5] ~ [f4,ab4,c5] [eb4,g4,bb4]",
        "~ ~ [c4,eb4,g4,bb4] ~",
    ];
    let chosenVibraphone =
        vibraphoneArray[Math.floor(Math.random() * vibraphoneArray.length)];
    return note(chosenVibraphone).s("gm_vibraphone").gain(0.32);
}

function randomEpiano() {
    let epianoArray = [
        "[eb3,g3,bb3,d4] ~ ~ [ab3,c4,eb4,g4]",
        "~ [f3,ab3,c4,eb4] ~ [g3,bb3,d4,f4]",
        "[eb3,bb3,d4] ~ [c3,g3,bb3,eb4] ~",
        "~ ~ [ab3,eb4,g4] [bb3,f4,ab4]",
    ];
    let chosenEpiano =
        epianoArray[Math.floor(Math.random() * epianoArray.length)];
    return note(chosenEpiano).s("gm_epiano2").lpf(1800).gain(0.32);
}

let kick = randomKick();
let snareMotifs = randomSnareMotifs();
let pedalHatMotifs = randomPedal();
let bass = randomBass();
let hita = randomHihat();
let trumpet = randomTrumpet();
let vibraphone = randomVibraphone();
let epiano = randomEpiano();

stack(
    kick,
    snareMotifs,
    pedalHatMotifs,
    bass,
    hita,
    trumpet,
    vibraphone,
    epiano,
);
