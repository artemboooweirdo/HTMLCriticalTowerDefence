const templates = {
  dummy: {
    name: "Dummy", 
    health: 4,
    speed: 1,
    type: "#424451",
    resistance: 0,
    isHidden: false,
  },
  speedy: {
    name: "Speedy",
    health: 3,
    speed: 2,
    type: "#024487",
    resistance: 0,
    isHidden: false,
  },
  slow: {
    name: "Slow",
    health: 20,
    speed: 0.5,
    type: "#514C50",
    resistance: 0,
    shatter: 0,
    sinking: 0,
    isHidden: false,
  },
  rusher: {
    name: "Rusher",
    health: 17,
    speed: 3,
    type: "#050609",
    resistance: 0,
    isHidden: false,
  },
  dummyBoss: {
    name: "Dummy Boss",
    health: 120,
    speed: 1,
    type: "#770000",
    resistance: 0,
    isHidden: false,
  },
  transparentDummy: {
    name: "Transparent Dummy",
    health: 10,
    speed: 2,
    type: "#424451b4",
    resistance: 0,
    isHidden: true,
  },
  tough: {
    name: "Tough",
    health: 50,
    speed: 0.5,
    type: "#2d2e34",
    resistance: 0,
    isHidden: false,
  },
  slowBoss: {
    name: "Slow Boss",
    health: 1000,
    speed: 0.1,
    type: "#000000",
    resistance: 0,
    isHidden: false,
  },
  transparentBoss: {
    name: "Transparent Boss",
    health: 600,
    speed: 1,
    type: "#424451b4",
    resistance: 0,
    isHidden: true,
  },
  eliteRusher: {
    name: "Elite Rusher",
    health: 90,
    speed: 4,
    type: "#aaaa00",
    resistance: 0,
    isHidden: false,
  },
  speedyBoss: {
    name: "Speedy Boss",
    health: 700,
    speed: 5,
    type: "#0000dd",
    resistance: 0,
    isHidden: false,
  },
  toughBoss: {
    name: "Tough Boss",
    health: 2500,
    speed: 0.5,
    type: "#122f23",
    resistance: 0,
    isHidden: false,
  },
  bigDummy: {
    name: "Big Dummy",
    health: 11750,
    speed: 0.2,
    type: "#dd3333",
    resistance: 0,
    isHidden: false,
  },

  feeble: {
    name: "Feeble",
    health: 4,
    speed: 1,
    type: "#aaaaaa",
    resistance: 0,
    isHidden: false,
  },
  feebleBoss: {
    name: "Feeble Boss",
    health: 75,
    speed: 1,
    type: "#999999",
    resistance: 0,
    isHidden: false,
  },
  greenMutation: {
    name: "Mutation",
    health: 5,
    speed: 2,
    type: "#00ff00",
    resistance: 0,
    isHidden: false,
    // spawns a random mutation on death, with a 33% chance of spawning each mutation type (5, 10 and 20 hp)
    // the speed is the same tho
    mutationDeath: {spawn: [{name: "mutation", health: 5}, {name: "mutation", health: 20}, {name: "mutation", health: 5}] }
  },

  shadowDummy: {
    name: "Shadow Dummy",
    health: 10,
    speed: 2,
    type: "#000000b7",
    resistance: 0,
    isHidden: true,
  },

  blueMutation: {
    name: "Mutation",
    health: 20,
    speed: 2,
    type: "#1111ff",
    resistance: 0,
    isHidden: false,
    // spawns a random mutation on death ranging from 10-40 hp
    mutationDeath: {
      spawn: [
        {name: "mutation", health: 10},
        {name: "mutation", health: 20},
        {name: "mutation", health: 20},
      ]
    }
  },

  dummymancer: {
    name: "Dummymancer",
    health: 300,
    speed: 0.4,
    type: "#101014",
    resistance: 0,
    isHidden: false,
    // periodically summons all of the enemies at once, with a 15s cooldown
    summon: {
      spawn: [
        {name: "dummy", health: 4},
        {name: "rusher", health: 17},
        {name: "slow", health: 20},
      ]
    }
  },
  moltenDummy: {
    name: "Molten Dummy",
    health: 60,
    speed: 1.3,
    type: "#ff4500",
    resistance: 0,
    isHidden: false,
  },
  frozenDummy: {
    name: "Frozen Dummy",
    health: 100,
    speed: 0.7,
    type: "#00ffff",
    resistance: 0,
    isHidden: false,
  },
  moltenBoss: {
    name: "Molten Boss",
    health: 500,
    speed: 0.2,
    type: "#ff4500",
    resistance: 0,
    isHidden: false,
  },
  frozenBoss: {
    name: "Frozen Boss",
    health: 1000,
    speed: 0.5,
    type: "#00ffff",
    resistance: 0,
    isHidden: false,
    splitterDeath: {
      spawn: [
        {name: "iceShard", health: 80},
        {name: "iceShard", health: 80},
        {name: "iceShard", health: 80},
      ]
    }
  },

  redMutation: {
    name: "Mutation",
    health: 150,
    speed: 1.5,
    type: "#ff0000",
    resistance: 0,
    isHidden: false,
    // spawns a random mutation on death ranging from 75-300 hp
    mutationDeath: {
      spawn: [
        {name: "mutation", health: 75},
        {name: "mutation", health: 150},
        {name: "mutation", health: 300},
      ]
    }
  },

  shadowBoss: {
    name: "Shadow Boss",
    health: 600,
    speed: 1,
    type: "#000000b7",
    resistance: 0,
    isHidden: true,
  },

  lightning: {
    name: "Lightning",
    health: 120,
    speed: 3.2,
    type: "#ffff00",
    resistance: 0,
    isHidden: false,
  },

  brute: {
    name: "Brute",
    health: 1500,
    speed: 0.7,
    type: "#888888",
    resistance: 0,
    isHidden: false,
    shieldHp: 1500,
    // on shield break, speed up 50%
    onShieldBreak: {
      speed: 1.05,
    }
  },
  zMechaIV: {
    name: "Z-Mecha-IV",
    health: 1111,
    speed: 1.5,
    type: "#a90000",
    resistance: 0,
    isHidden: false,
    abilities: [{
      cooldown: 10,
      type: "stun",
      method: "single",
      // How long it takes the enemy to do that attack.
      stopDuration: 1,
      duration: 1,
    }]
  },
  dummymancerBoss: {
    name: "Dummymancer Boss",
    health: 2500,
    speed: 0.5,
    type: "#101014",
    resistance: 0,
    isHidden: false,
    // summons enemies
    abilities: [{
      spawn: [
        {name: "feebleBoss", health: 75},
        {name: "feebleBoss", health: 75},
        {name: "rusher", health: 17},
        {name: "slow", health: 20},
      ]
    }]
  },
  lightningAlpha: {
    name: "Lightning Alpha",
    health: 2900,
    speed: 1.6,
    type: "#ffff00",
    resistance: 0,
    isHidden: false,
    // Percentage immunity (does damage no effects)
    immulities: {electric: 100},
    abilities: [{
      cooldown: 5,
      type: "stun",
      method: "aoe",
      target: "self",
      stopDuration: 0,
      duration: 4,
    }],
  },
  volt: {
    name: "Volt",
    health: 13000,
    speed: 2.5,
    type: "#ffff00",
    resistance: 0,
    isHidden: false,
    // Percentage immunity (does damage no effects)
    immulities: {electric: 100, freeze: 100},
    abilities: [{
      name: "Electric Strike",
      cooldown: 20,
      amount: 2,
      type: "stun",
      method: "single",
      target: "highLevel",
      stopDuration: 3,
      duration: 12,
    },
    {
      name: "High Voltage",
      cooldown: 30,
      type: "stun",
      method: "aoe",
      aoeRadius: 50,
      target: "tower",
      stopDuration: 5,
      duration: 10,
    }
  ]
  },
  superDummy: {
    name: "Super Dummy",
    health: 60000,
    speed: 1,
    type: "#bbbbbb",
    resistance: 0,
    isHidden: false,
    immunities: {freeze: 100, elemental: 20},
    // Code these in later im to tired for this
    abilities: [{
      name: "Elemental Shift"
    },
    {
      name: "Smash",
    },
    {
      name: "Elemental Call"
    },
    {
      name: "Fireballs"
    },
    {
      name: "Electrified"
    }
  ]
  },
  sturdy: {
    name: "sturdy",
    health: 5,
    speed: 1,
    type: "#dddddd",
    resistance: 0,
    isHidden: false,
  },
  quick: {
    name: "quick",
    health: 4,
    speed: 3,
    type: "#014486",
    resistance: 0,
    isHidden: false,
    },
    strong: {
      name: "strong",
      health: 26,
      speed: 0.5,
      type: "#3d2100",
      resistance: 0,
      isHidden: false,
    },
    sturdyBoss: {
      name: "sturdyBoss",
      health: 120,
      speed: 0.3,
      type: "#dddddd",
      resistance: 2, // Calculated as  (x / x+1)% damage reduction so its 66%
      isHidden: false,
    },
    blight: {
      name: "blight",
      health: 18,
      speed: 3,
      type: "#450545c1",
      resistance: 0,
      isHidden: true,
    },

};

export default templates;
