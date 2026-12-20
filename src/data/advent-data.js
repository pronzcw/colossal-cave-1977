// Canonical 1977 Crowther & Woods 350-point Colossal Cave Adventure data
// Parsed directly from the public-domain advent.dat dataset.
export const ADVENT_DATA = {
  "rooms": {
    "0": {
      "n": 0,
      "long": "",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": []
    },
    "1": {
      "n": 1,
      "long": "YOU ARE STANDING AT THE END OF A ROAD BEFORE A SMALL BRICK BUILDING.\nAROUND YOU IS A FOREST.  A SMALL STREAM FLOWS OUT OF THE BUILDING AND\nDOWN A GULLY.",
      "short": "YOU'RE AT END OF ROAD AGAIN.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            2,
            44,
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 2
          }
        },
        {
          "isForced": false,
          "verbs": [
            3,
            12,
            19,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 3
          }
        },
        {
          "isForced": false,
          "verbs": [
            5,
            13,
            14,
            46,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 4
          }
        },
        {
          "isForced": false,
          "verbs": [
            6,
            45,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        },
        {
          "isForced": false,
          "verbs": [
            63
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        }
      ]
    },
    "2": {
      "n": 2,
      "long": "YOU HAVE WALKED UP A HILL, STILL IN THE FOREST.  THE ROAD SLOPES BACK\nDOWN THE OTHER SIDE OF THE HILL.  THERE IS A BUILDING IN THE DISTANCE.",
      "short": "YOU'RE AT HILL IN ROAD.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            2,
            12,
            7,
            43,
            45,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 1
          }
        },
        {
          "isForced": false,
          "verbs": [
            6,
            45,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        }
      ]
    },
    "3": {
      "n": 3,
      "long": "YOU ARE INSIDE A BUILDING, A WELL HOUSE FOR A LARGE SPRING.",
      "short": "YOU'RE INSIDE BUILDING.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            3,
            11,
            32,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 1
          }
        },
        {
          "isForced": false,
          "verbs": [
            62
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 11
          }
        },
        {
          "isForced": false,
          "verbs": [
            65
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 33
          }
        },
        {
          "isForced": false,
          "verbs": [
            5,
            14
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 79
          }
        }
      ]
    },
    "4": {
      "n": 4,
      "long": "YOU ARE IN A VALLEY IN THE FOREST BESIDE A STREAM TUMBLING ALONG A\nROCKY BED.",
      "short": "YOU'RE IN VALLEY.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            4,
            12,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 1
          }
        },
        {
          "isForced": false,
          "verbs": [
            6,
            43,
            44,
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        },
        {
          "isForced": false,
          "verbs": [
            5,
            46,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 7
          }
        },
        {
          "isForced": false,
          "verbs": [
            63
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        }
      ]
    },
    "5": {
      "n": 5,
      "long": "YOU ARE IN OPEN FOREST, WITH A DEEP VALLEY TO ONE SIDE.",
      "short": "YOU'RE IN FOREST.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            9,
            43,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 4
          }
        },
        {
          "isForced": false,
          "verbs": [
            6,
            7,
            45
          ],
          "condition": [
            "%",
            50
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        },
        {
          "isForced": false,
          "verbs": [
            6
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 6
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        }
      ]
    },
    "6": {
      "n": 6,
      "long": "YOU ARE IN OPEN FOREST NEAR BOTH A VALLEY AND A ROAD.",
      "short": "YOU'RE IN FOREST.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            2,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 1
          }
        },
        {
          "isForced": false,
          "verbs": [
            9,
            43,
            44,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 4
          }
        },
        {
          "isForced": false,
          "verbs": [
            6,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        }
      ]
    },
    "7": {
      "n": 7,
      "long": "AT YOUR FEET ALL THE WATER OF THE STREAM SPLASHES INTO A 2-INCH SLIT\nIN THE ROCK.  DOWNSTREAM THE STREAMBED IS BARE ROCK.",
      "short": "YOU'RE AT SLIT IN STREAMBED.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            12
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 1
          }
        },
        {
          "isForced": false,
          "verbs": [
            4,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 4
          }
        },
        {
          "isForced": false,
          "verbs": [
            6,
            43,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        },
        {
          "isForced": false,
          "verbs": [
            5,
            15,
            16,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        },
        {
          "isForced": false,
          "verbs": [
            60,
            14,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 95
          }
        }
      ]
    },
    "8": {
      "n": 8,
      "long": "YOU ARE IN A 20-FOOT DEPRESSION FLOORED WITH BARE DIRT.  SET INTO THE\nDIRT IS A STRONG STEEL GRATE MOUNTED IN CONCRETE.  A DRY STREAMBED\nLEADS INTO THE DEPRESSION.",
      "short": "YOU'RE OUTSIDE GRATE.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            6,
            43,
            44,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 5
          }
        },
        {
          "isForced": false,
          "verbs": [
            12
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 1
          }
        },
        {
          "isForced": false,
          "verbs": [
            4,
            13,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 7
          }
        },
        {
          "isForced": false,
          "verbs": [
            3,
            19,
            30
          ],
          "condition": [
            "prop!=",
            3,
            0
          ],
          "action": {
            "type": "room",
            "n": 9
          }
        },
        {
          "isForced": false,
          "verbs": [
            3
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 93
          }
        }
      ]
    },
    "9": {
      "n": 9,
      "long": "YOU ARE IN A SMALL CHAMBER BENEATH A 3X3 STEEL GRATE TO THE SURFACE.\nA LOW CRAWL OVER COBBLES LEADS INWARD TO THE WEST.",
      "short": "YOU'RE BELOW THE GRATE.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            11,
            29
          ],
          "condition": [
            "prop!=",
            3,
            0
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        },
        {
          "isForced": false,
          "verbs": [
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 93
          }
        },
        {
          "isForced": false,
          "verbs": [
            17,
            18,
            19,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 10
          }
        },
        {
          "isForced": false,
          "verbs": [
            31
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        },
        {
          "isForced": false,
          "verbs": [
            51
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 11
          }
        }
      ]
    },
    "10": {
      "n": 10,
      "long": "YOU ARE CRAWLING OVER COBBLES IN A LOW PASSAGE.  THERE IS A DIM LIGHT\nAT THE EAST END OF THE PASSAGE.",
      "short": "YOU'RE IN COBBLE CRAWL.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            11,
            20,
            21,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 9
          }
        },
        {
          "isForced": false,
          "verbs": [
            19,
            22,
            44,
            51
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 11
          }
        },
        {
          "isForced": false,
          "verbs": [
            31
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        }
      ]
    },
    "11": {
      "n": 11,
      "long": "YOU ARE IN A DEBRIS ROOM FILLED WITH STUFF WASHED IN FROM THE SURFACE.\nA LOW WIDE PASSAGE WITH COBBLES BECOMES PLUGGED WITH MUD AND DEBRIS\nHERE, BUT AN AWKWARD CANYON LEADS UPWARD AND WEST.  A NOTE ON THE WALL\nSAYS \"MAGIC WORD XYZZY\".",
      "short": "YOU'RE IN DEBRIS ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            63
          ],
          "condition": [
            "prop!=",
            3,
            0
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        },
        {
          "isForced": false,
          "verbs": [
            64
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 9
          }
        },
        {
          "isForced": false,
          "verbs": [
            17,
            18,
            23,
            24,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 10
          }
        },
        {
          "isForced": false,
          "verbs": [
            25,
            19,
            29,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 12
          }
        },
        {
          "isForced": false,
          "verbs": [
            62
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 3
          }
        },
        {
          "isForced": false,
          "verbs": [
            31
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        }
      ]
    },
    "12": {
      "n": 12,
      "long": "YOU ARE IN AN AWKWARD SLOPING EAST/WEST CANYON.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            63
          ],
          "condition": [
            "prop!=",
            3,
            0
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        },
        {
          "isForced": false,
          "verbs": [
            64
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 9
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            43,
            51
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 11
          }
        },
        {
          "isForced": false,
          "verbs": [
            19,
            29,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 13
          }
        },
        {
          "isForced": false,
          "verbs": [
            31
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        }
      ]
    },
    "13": {
      "n": 13,
      "long": "YOU ARE IN A SPLENDID CHAMBER THIRTY FEET HIGH.  THE WALLS ARE FROZEN\nRIVERS OF ORANGE STONE.  AN AWKWARD CANYON AND A GOOD PASSAGE EXIT\nFROM EAST AND WEST SIDES OF THE CHAMBER.",
      "short": "YOU'RE IN BIRD CHAMBER.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            63
          ],
          "condition": [
            "prop!=",
            3,
            0
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        },
        {
          "isForced": false,
          "verbs": [
            64
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 9
          }
        },
        {
          "isForced": false,
          "verbs": [
            51
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 11
          }
        },
        {
          "isForced": false,
          "verbs": [
            25,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 12
          }
        },
        {
          "isForced": false,
          "verbs": [
            23,
            31,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        }
      ]
    },
    "14": {
      "n": 14,
      "long": "AT YOUR FEET IS A SMALL PIT BREATHING TRACES OF WHITE MIST.  AN EAST\nPASSAGE ENDS HERE EXCEPT FOR A SMALL CRACK LEADING ON.",
      "short": "YOU'RE AT TOP OF SMALL PIT.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            63
          ],
          "condition": [
            "prop!=",
            3,
            0
          ],
          "action": {
            "type": "room",
            "n": 8
          }
        },
        {
          "isForced": false,
          "verbs": [
            64
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 9
          }
        },
        {
          "isForced": false,
          "verbs": [
            51
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 11
          }
        },
        {
          "isForced": false,
          "verbs": [
            23,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 13
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            31,
            34
          ],
          "condition": [
            "carrying",
            50
          ],
          "action": {
            "type": "room",
            "n": 20
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 15
          }
        },
        {
          "isForced": false,
          "verbs": [
            33,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 16
          }
        }
      ]
    },
    "15": {
      "n": 15,
      "long": "YOU ARE AT ONE END OF A VAST HALL STRETCHING FORWARD OUT OF SIGHT TO\nTHE WEST.  THERE ARE OPENINGS TO EITHER SIDE.  NEARBY, A WIDE STONE\nSTAIRCASE LEADS DOWNWARD.  THE HALL IS FILLED WITH WISPS OF WHITE MIST\nSWAYING TO AND FRO ALMOST AS IF ALIVE.  A COLD WIND BLOWS UP THE\nSTAIRCASE.  THERE IS A PASSAGE AT THE TOP OF A DOME BEHIND YOU.",
      "short": "YOU'RE IN HALL OF MISTS.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            36,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 18
          }
        },
        {
          "isForced": false,
          "verbs": [
            7,
            38,
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 17
          }
        },
        {
          "isForced": false,
          "verbs": [
            10,
            30,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 19
          }
        },
        {
          "isForced": false,
          "verbs": [
            29,
            31,
            34,
            35,
            23,
            43
          ],
          "condition": [
            "carrying",
            50
          ],
          "action": {
            "type": "room",
            "n": 22
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        },
        {
          "isForced": false,
          "verbs": [
            55
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 34
          }
        }
      ]
    },
    "16": {
      "n": 16,
      "long": "THE CRACK IS FAR TOO SMALL FOR YOU TO FOLLOW.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 14
          }
        }
      ]
    },
    "17": {
      "n": 17,
      "long": "YOU ARE ON THE EAST BANK OF A FISSURE SLICING CLEAR ACROSS THE HALL.\nTHE MIST IS QUITE THICK HERE, AND THE FISSURE IS TOO WIDE TO JUMP.",
      "short": "YOU'RE ON EAST BANK OF FISSURE.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            38,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 15
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            "prop!=",
            12,
            0
          ],
          "action": {
            "type": "message",
            "n": 96
          }
        },
        {
          "isForced": false,
          "verbs": [
            7
          ],
          "condition": [
            "prop!=",
            12,
            1
          ],
          "action": {
            "type": "room",
            "n": 21
          }
        },
        {
          "isForced": false,
          "verbs": [
            41,
            42,
            44,
            69
          ],
          "condition": [
            "prop!=",
            12,
            1
          ],
          "action": {
            "type": "message",
            "n": 97
          }
        },
        {
          "isForced": false,
          "verbs": [
            41
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 27
          }
        }
      ]
    },
    "18": {
      "n": 18,
      "long": "THIS IS A LOW ROOM WITH A CRUDE NOTE ON THE WALL.  THE NOTE SAYS,\n\"YOU WON'T GET IT UP THE STEPS\".",
      "short": "YOU'RE IN NUGGET OF GOLD ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            38,
            11,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 15
          }
        }
      ]
    },
    "19": {
      "n": 19,
      "long": "YOU ARE IN THE HALL OF THE MOUNTAIN KING, WITH PASSAGES OFF IN ALL\nDIRECTIONS.",
      "short": "YOU'RE IN HALL OF MT KING",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            10,
            29,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 15
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            36
          ],
          "condition": [
            "prop!=",
            11,
            0
          ],
          "action": {
            "type": "room",
            "n": 28
          }
        },
        {
          "isForced": false,
          "verbs": [
            46,
            37
          ],
          "condition": [
            "prop!=",
            11,
            0
          ],
          "action": {
            "type": "room",
            "n": 29
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            7
          ],
          "condition": [
            "prop!=",
            11,
            0
          ],
          "action": {
            "type": "room",
            "n": 30
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 32
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            "%",
            35
          ],
          "action": {
            "type": "room",
            "n": 74
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            "carrying_or_in_room_with",
            11
          ],
          "action": {
            "type": "room",
            "n": 32
          }
        },
        {
          "isForced": false,
          "verbs": [
            66
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 74
          }
        }
      ]
    },
    "20": {
      "n": 20,
      "long": "YOU ARE AT THE BOTTOM OF THE PIT WITH A BROKEN NECK.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 0
          }
        }
      ]
    },
    "21": {
      "n": 21,
      "long": "YOU DIDN'T MAKE IT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 0
          }
        }
      ]
    },
    "22": {
      "n": 22,
      "long": "THE DOME IS UNCLIMBABLE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 15
          }
        }
      ]
    },
    "23": {
      "n": 23,
      "long": "YOU ARE AT THE WEST END OF THE TWOPIT ROOM.  THERE IS A LARGE HOLE IN\nTHE WALL ABOVE THE PIT AT THIS END OF THE ROOM.",
      "short": "YOU'RE AT WEST END OF TWOPIT ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            42
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 67
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            61
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 68
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            31
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 25
          }
        },
        {
          "isForced": false,
          "verbs": [
            52
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 148
          }
        }
      ]
    },
    "24": {
      "n": 24,
      "long": "YOU ARE AT THE BOTTOM OF THE EASTERN PIT IN THE TWOPIT ROOM.  THERE IS\nA SMALL POOL OF OIL IN ONE CORNER OF THE PIT.",
      "short": "YOU'RE IN EAST PIT.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": 22,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 67
          }
        }
      ]
    },
    "25": {
      "n": 25,
      "long": "YOU ARE AT THE BOTTOM OF THE WESTERN PIT IN THE TWOPIT ROOM.  THERE IS\nA LARGE HOLE IN THE WALL ABOUT 25 FEET ABOVE YOU.",
      "short": "YOU'RE IN WEST PIT.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 23
          }
        },
        {
          "isForced": false,
          "verbs": [
            56
          ],
          "condition": [
            "prop!=",
            24,
            4
          ],
          "action": {
            "type": "room",
            "n": 31
          }
        },
        {
          "isForced": false,
          "verbs": [
            56
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 26
          }
        }
      ]
    },
    "26": {
      "n": 26,
      "long": "YOU CLAMBER UP THE PLANT AND SCURRY THROUGH THE HOLE AT THE TOP.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 88
          }
        }
      ]
    },
    "27": {
      "n": 27,
      "long": "YOU ARE ON THE WEST SIDE OF THE FISSURE IN THE HALL OF MISTS.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            "prop!=",
            12,
            0
          ],
          "action": {
            "type": "message",
            "n": 96
          }
        },
        {
          "isForced": false,
          "verbs": [
            7
          ],
          "condition": [
            "prop!=",
            12,
            1
          ],
          "action": {
            "type": "room",
            "n": 21
          }
        },
        {
          "isForced": false,
          "verbs": [
            41,
            42,
            43,
            69
          ],
          "condition": [
            "prop!=",
            12,
            1
          ],
          "action": {
            "type": "message",
            "n": 97
          }
        },
        {
          "isForced": false,
          "verbs": [
            41
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 17
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 40
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 41
          }
        }
      ]
    },
    "28": {
      "n": 28,
      "long": "YOU ARE IN A LOW N/S PASSAGE AT A HOLE IN THE FLOOR.  THE HOLE GOES\nDOWN TO AN E/W PASSAGE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            38,
            11,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 19
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            55
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 33
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            52
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 36
          }
        }
      ]
    },
    "29": {
      "n": 29,
      "long": "YOU ARE IN THE SOUTH SIDE CHAMBER.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            38,
            11,
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 19
          }
        }
      ]
    },
    "30": {
      "n": 30,
      "long": "YOU ARE IN THE WEST SIDE CHAMBER OF THE HALL OF THE MOUNTAIN KING.\nA PASSAGE CONTINUES WEST AND UP HERE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            38,
            11,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 19
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 62
          }
        }
      ]
    },
    "31": {
      "n": 31,
      "long": "",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            "prop!=",
            24,
            2
          ],
          "action": {
            "type": "room",
            "n": 89
          }
        },
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 90
          }
        }
      ]
    },
    "32": {
      "n": 32,
      "long": "YOU CAN'T GET BY THE SNAKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 19
          }
        }
      ]
    },
    "33": {
      "n": 33,
      "long": "YOU ARE IN A LARGE ROOM, WITH A PASSAGE TO THE SOUTH, A PASSAGE TO THE\nWEST, AND A WALL OF BROKEN ROCK TO THE EAST.  THERE IS A LARGE \"Y2\" ON\nA ROCK IN THE ROOM'S CENTER.",
      "short": "YOU'RE AT \"Y2\".",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            65
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 3
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 28
          }
        },
        {
          "isForced": false,
          "verbs": [
            43,
            53,
            54
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 34
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 35
          }
        },
        {
          "isForced": false,
          "verbs": [
            71
          ],
          "condition": [
            "carrying",
            59
          ],
          "action": {
            "type": "special",
            "n": 302
          }
        },
        {
          "isForced": false,
          "verbs": [
            71
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 100
          }
        }
      ]
    },
    "34": {
      "n": 34,
      "long": "YOU ARE IN A JUMBLE OF ROCK, WITH CRACKS EVERYWHERE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30,
            55
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 33
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 15
          }
        }
      ]
    },
    "35": {
      "n": 35,
      "long": "YOU'RE AT A LOW WINDOW OVERLOOKING A HUGE PIT, WHICH EXTENDS UP OUT OF\nSIGHT.  A FLOOR IS INDISTINCTLY VISIBLE OVER 50 FEET BELOW.  TRACES OF\nWHITE MIST COVER THE FLOOR OF THE PIT, BECOMING THICKER TO THE RIGHT.\nMARKS IN THE DUST AROUND THE WINDOW WOULD SEEM TO INDICATE THAT\nSOMEONE HAS BEEN HERE RECENTLY.  DIRECTLY ACROSS THE PIT FROM YOU AND\n25 FEET AWAY THERE IS A SIMILAR WINDOW LOOKING INTO A LIGHTED ROOM.  A\nSHADOWY FIGURE CAN BE SEEN THERE PEERING BACK AT YOU.",
      "short": "YOU'RE AT WINDOW ON PIT.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            55
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 33
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 20
          }
        }
      ]
    },
    "36": {
      "n": 36,
      "long": "YOU ARE IN A DIRTY BROKEN PASSAGE.  TO THE EAST IS A CRAWL.  TO THE\nWEST IS A LARGE PASSAGE.  ABOVE YOU IS A HOLE TO ANOTHER PASSAGE.",
      "short": "YOU'RE IN DIRTY PASSAGE.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 37
          }
        },
        {
          "isForced": false,
          "verbs": [
            29,
            52
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 28
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 39
          }
        },
        {
          "isForced": false,
          "verbs": [
            70
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        }
      ]
    },
    "37": {
      "n": 37,
      "long": "YOU ARE ON THE BRINK OF A SMALL CLEAN CLIMBABLE PIT.  A CRAWL LEADS\nWEST.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 36
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            31,
            56
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 38
          }
        }
      ]
    },
    "38": {
      "n": 38,
      "long": "YOU ARE IN THE BOTTOM OF A SMALL PIT WITH A LITTLE STREAM, WHICH\nENTERS AND EXITS THROUGH TINY SLITS.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            56,
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 37
          }
        },
        {
          "isForced": false,
          "verbs": [
            60,
            14,
            30,
            4,
            5
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 95
          }
        }
      ]
    },
    "39": {
      "n": 39,
      "long": "YOU ARE IN A LARGE ROOM FULL OF DUSTY ROCKS.  THERE IS A BIG HOLE IN\nTHE FLOOR.  THERE ARE CRACKS EVERYWHERE, AND A PASSAGE LEADING EAST.",
      "short": "YOU'RE IN DUSTY ROCK ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            23
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 36
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            52,
            58
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 64
          }
        },
        {
          "isForced": false,
          "verbs": [
            70
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        }
      ]
    },
    "40": {
      "n": 40,
      "long": "YOU HAVE CRAWLED THROUGH A VERY LOW WIDE PASSAGE PARALLEL TO AND NORTH\nOF THE HALL OF MISTS.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 41
          }
        }
      ]
    },
    "41": {
      "n": 41,
      "long": "YOU ARE AT THE WEST END OF HALL OF MISTS.  A LOW WIDE CRAWL CONTINUES\nWEST AND ANOTHER GOES NORTH.  TO THE SOUTH IS A LITTLE PASSAGE 6 FEET\nOFF THE FLOOR.",
      "short": "YOU'RE AT WEST END OF HALL OF MISTS.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            29,
            23,
            56
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 42
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 27
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 59
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 60
          }
        }
      ]
    },
    "42": {
      "n": 42,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 41
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 42
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 43
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 45
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 80
          }
        }
      ]
    },
    "43": {
      "n": 43,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 42
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 44
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 45
          }
        }
      ]
    },
    "44": {
      "n": 44,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 43
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 48
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 50
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 82
          }
        }
      ]
    },
    "45": {
      "n": 45,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 42
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 43
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 46
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 47
          }
        },
        {
          "isForced": false,
          "verbs": [
            29,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 87
          }
        }
      ]
    },
    "46": {
      "n": 46,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 45
          }
        }
      ]
    },
    "47": {
      "n": 47,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 45
          }
        }
      ]
    },
    "48": {
      "n": 48,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 44
          }
        }
      ]
    },
    "49": {
      "n": 49,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 50
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 51
          }
        }
      ]
    },
    "50": {
      "n": 50,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 44
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 49
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 51
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 52
          }
        }
      ]
    },
    "51": {
      "n": 51,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 49
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 50
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 52
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 53
          }
        }
      ]
    },
    "52": {
      "n": 52,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 50
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 51
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 52
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 53
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 55
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 86
          }
        }
      ]
    },
    "53": {
      "n": 53,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 51
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 52
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 54
          }
        }
      ]
    },
    "54": {
      "n": 54,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 53
          }
        }
      ]
    },
    "55": {
      "n": 55,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 52
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 55
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 57
          }
        }
      ]
    },
    "56": {
      "n": 56,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 55
          }
        }
      ]
    },
    "57": {
      "n": 57,
      "long": "YOU ARE ON THE BRINK OF A THIRTY FOOT PIT WITH A MASSIVE ORANGE COLUMN\nDOWN ONE WALL.  YOU COULD CLIMB DOWN HERE BUT YOU COULD NOT GET BACK\nUP.  THE MAZE CONTINUES AT THIS LEVEL.",
      "short": "YOU'RE AT BRINK OF PIT.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30,
            56
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 13
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 55
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 58
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 83
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 84
          }
        }
      ]
    },
    "58": {
      "n": 58,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 57
          }
        }
      ]
    },
    "59": {
      "n": 59,
      "long": "YOU HAVE CRAWLED THROUGH A VERY LOW WIDE PASSAGE PARALLEL TO AND NORTH\nOF THE HALL OF MISTS.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 27
          }
        }
      ]
    },
    "60": {
      "n": 60,
      "long": "YOU ARE AT THE EAST END OF A VERY LONG HALL APPARENTLY WITHOUT SIDE\nCHAMBERS.  TO THE EAST A LOW WIDE CRAWL SLANTS UP.  TO THE NORTH A\nROUND TWO FOOT HOLE SLANTS DOWN.",
      "short": "YOU'RE AT EAST END OF LONG HALL.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            29,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 41
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 61
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            30,
            52
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 62
          }
        }
      ]
    },
    "61": {
      "n": 61,
      "long": "YOU ARE AT THE WEST END OF A VERY LONG FEATURELESS HALL.  THE HALL\nJOINS UP WITH A NARROW NORTH/SOUTH PASSAGE.",
      "short": "YOU'RE AT WEST END OF LONG HALL.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 60
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 62
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            "not_dwarf"
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        }
      ]
    },
    "62": {
      "n": 62,
      "long": "YOU ARE AT A CROSSOVER OF A HIGH N/S PASSAGE AND A LOW E/W ONE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 60
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 63
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 30
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 61
          }
        }
      ]
    },
    "63": {
      "n": 63,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 62
          }
        }
      ]
    },
    "64": {
      "n": 64,
      "long": "YOU ARE AT A COMPLEX JUNCTION.  A LOW HANDS AND KNEES PASSAGE FROM THE\nNORTH JOINS A HIGHER CRAWL FROM THE EAST TO MAKE A WALKING PASSAGE\nGOING WEST.  THERE IS ALSO A LARGE ROOM ABOVE.  THE AIR IS DAMP HERE.",
      "short": "YOU'RE AT COMPLEX JUNCTION.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            56,
            59
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 39
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            70
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            74
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 103
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 106
          }
        }
      ]
    },
    "65": {
      "n": 65,
      "long": "YOU ARE IN BEDQUILT, A LONG EAST/WEST PASSAGE WITH HOLES EVERYWHERE.\nTO EXPLORE AT RANDOM SELECT NORTH, SOUTH, UP, OR DOWN.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 64
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 66
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            "%",
            80
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            61
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 68
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            "%",
            80
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            "%",
            50
          ],
          "action": {
            "type": "room",
            "n": 70
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 39
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            "%",
            60
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            "%",
            75
          ],
          "action": {
            "type": "room",
            "n": 72
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 71
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            "%",
            80
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 106
          }
        }
      ]
    },
    "66": {
      "n": 66,
      "long": "YOU ARE IN A ROOM WHOSE WALLS RESEMBLE SWISS CHEESE.  OBVIOUS PASSAGES\nGO WEST, EAST, NE, AND NW.  PART OF THE ROOM IS OCCUPIED BY A LARGE\nBEDROCK BLOCK.",
      "short": "YOU'RE IN SWISS CHEESE ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 67
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            "%",
            80
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            25
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 77
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 96
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            "%",
            50
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            72
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 97
          }
        }
      ]
    },
    "67": {
      "n": 67,
      "long": "YOU ARE AT THE EAST END OF THE TWOPIT ROOM.  THE FLOOR HERE IS\nLITTERED WITH THIN ROCK SLABS, WHICH MAKE IT EASY TO DESCEND THE PITS.\nTHERE IS A PATH HERE BYPASSING THE PITS TO CONNECT PASSAGES FROM EAST\nAND WEST.  THERE ARE HOLES ALL OVER, BUT THE ONLY BIG ONE IS ON THE\nWALL DIRECTLY OVER THE WEST PIT WHERE YOU CAN'T GET TO IT.",
      "short": "YOU'RE AT EAST END OF TWOPIT ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 66
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            42
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 23
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            31
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 24
          }
        }
      ]
    },
    "68": {
      "n": 68,
      "long": "YOU ARE IN A LARGE LOW CIRCULAR CHAMBER WHOSE FLOOR IS AN IMMENSE SLAB\nFALLEN FROM THE CEILING (SLAB ROOM).  EAST AND WEST THERE ONCE WERE\nLARGE PASSAGES, BUT THEY ARE NOW FILLED WITH BOULDERS.  LOW SMALL\nPASSAGES GO NORTH AND SOUTH, AND THE SOUTH ONE QUICKLY BENDS WEST\nAROUND THE BOULDERS.",
      "short": "YOU'RE IN SLAB ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 23
          }
        },
        {
          "isForced": false,
          "verbs": [
            29,
            56
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 69
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        }
      ]
    },
    "69": {
      "n": 69,
      "long": "YOU ARE IN A SECRET N/S CANYON ABOVE A LARGE ROOM.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30,
            61
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 68
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            "prop!=",
            31,
            0
          ],
          "action": {
            "type": "room",
            "n": 120
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 119
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 109
          }
        },
        {
          "isForced": false,
          "verbs": [
            75
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 113
          }
        }
      ]
    },
    "70": {
      "n": 70,
      "long": "YOU ARE IN A SECRET N/S CANYON ABOVE A SIZABLE PASSAGE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 71
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            23
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 111
          }
        }
      ]
    },
    "71": {
      "n": 71,
      "long": "YOU ARE IN A SECRET CANYON AT A JUNCTION OF THREE CANYONS, BEARING\nNORTH, SOUTH, AND SE.  THE NORTH ONE IS AS TALL AS THE OTHER TWO\nCOMBINED.",
      "short": "YOU'RE AT JUNCTION OF THREE SECRET CANYONS.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 70
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 110
          }
        }
      ]
    },
    "72": {
      "n": 72,
      "long": "YOU ARE IN A LARGE LOW ROOM.  CRAWLS LEAD NORTH, SE, AND SW.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            70
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 118
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 73
          }
        },
        {
          "isForced": false,
          "verbs": [
            48,
            72
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 97
          }
        }
      ]
    },
    "73": {
      "n": 73,
      "long": "DEAD END CRAWL.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            17,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 72
          }
        }
      ]
    },
    "74": {
      "n": 74,
      "long": "YOU ARE IN A SECRET CANYON WHICH HERE RUNS E/W.  IT CROSSES OVER A\nVERY TIGHT CANYON 15 FEET BELOW.  IF YOU GO DOWN YOU MAY NOT BE ABLE\nTO GET BACK UP.",
      "short": "YOU'RE IN SECRET E/W CANYON ABOVE TIGHT CANYON.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 19
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            "prop!=",
            31,
            0
          ],
          "action": {
            "type": "room",
            "n": 120
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 121
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 75
          }
        }
      ]
    },
    "75": {
      "n": 75,
      "long": "YOU ARE AT A WIDE PLACE IN A VERY TIGHT N/S CANYON.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 76
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 77
          }
        }
      ]
    },
    "76": {
      "n": 76,
      "long": "THE CANYON HERE BECOMES TOO TIGHT TO GO FURTHER SOUTH.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 75
          }
        }
      ]
    },
    "77": {
      "n": 77,
      "long": "YOU ARE IN A TALL E/W CANYON.  A LOW TIGHT CRAWL GOES 3 FEET NORTH AND\nSEEMS TO OPEN UP.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 75
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 78
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 66
          }
        }
      ]
    },
    "78": {
      "n": 78,
      "long": "THE CANYON RUNS INTO A MASS OF BOULDERS -- DEAD END.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 77
          }
        }
      ]
    },
    "79": {
      "n": 79,
      "long": "THE STREAM FLOWS OUT THROUGH A PAIR OF 1 FOOT DIAMETER SEWER PIPES.\nIT WOULD BE ADVISABLE TO USE THE EXIT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 3
          }
        }
      ]
    },
    "80": {
      "n": 80,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 42
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 80
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 81
          }
        }
      ]
    },
    "81": {
      "n": 81,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 80
          }
        }
      ]
    },
    "82": {
      "n": 82,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 44
          }
        }
      ]
    },
    "83": {
      "n": 83,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 57
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 84
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 85
          }
        }
      ]
    },
    "84": {
      "n": 84,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 57
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 83
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 114
          }
        }
      ]
    },
    "85": {
      "n": 85,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 83
          }
        }
      ]
    },
    "86": {
      "n": 86,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 52
          }
        }
      ]
    },
    "87": {
      "n": 87,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL ALIKE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 45
          }
        }
      ]
    },
    "88": {
      "n": 88,
      "long": "YOU ARE IN A LONG, NARROW CORRIDOR STRETCHING OUT OF SIGHT TO THE\nWEST.  AT THE EASTERN END IS A HOLE THROUGH WHICH YOU CAN SEE A\nPROFUSION OF LEAVES.",
      "short": "YOU'RE IN NARROW CORRIDOR.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30,
            56,
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 25
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 20
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            27
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 92
          }
        }
      ]
    },
    "89": {
      "n": 89,
      "long": "THERE IS NOTHING HERE TO CLIMB.  USE \"UP\" OR \"OUT\" TO LEAVE THE PIT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 25
          }
        }
      ]
    },
    "90": {
      "n": 90,
      "long": "YOU HAVE CLIMBED UP THE PLANT AND OUT OF THE PIT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": true,
          "verbs": [],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 23
          }
        }
      ]
    },
    "91": {
      "n": 91,
      "long": "YOU ARE AT THE TOP OF A STEEP INCLINE ABOVE A LARGE ROOM.  YOU COULD\nCLIMB DOWN HERE, BUT YOU WOULD NOT BE ABLE TO CLIMB UP.  THERE IS A\nPASSAGE LEADING BACK TO THE NORTH.",
      "short": "YOU'RE AT STEEP INCLINE ABOVE LARGE ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45,
            73,
            23
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 95
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            56
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 72
          }
        }
      ]
    },
    "92": {
      "n": 92,
      "long": "YOU ARE IN THE GIANT ROOM.  THE CEILING HERE IS TOO HIGH UP FOR YOUR\nLAMP TO SHOW IT.  CAVERNOUS PASSAGES LEAD EAST, NORTH, AND SOUTH.  ON\nTHE WEST WALL IS SCRAWLED THE INSCRIPTION, \"FEE FIE FOE FOO\" [SIC].",
      "short": "YOU'RE IN GIANT ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 88
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 93
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 94
          }
        }
      ]
    },
    "93": {
      "n": 93,
      "long": "THE PASSAGE HERE IS BLOCKED BY A RECENT CAVE-IN.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            27,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 92
          }
        }
      ]
    },
    "94": {
      "n": 94,
      "long": "YOU ARE AT ONE END OF AN IMMENSE NORTH/SOUTH PASSAGE.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            27,
            23
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 92
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            3,
            73
          ],
          "condition": [
            "prop!=",
            9,
            0
          ],
          "action": {
            "type": "room",
            "n": 95
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 111
          }
        }
      ]
    },
    "95": {
      "n": 95,
      "long": "YOU ARE IN A MAGNIFICENT CAVERN WITH A RUSHING STREAM, WHICH CASCADES\nOVER A SPARKLING WATERFALL INTO A ROARING WHIRLPOOL WHICH DISAPPEARS\nTHROUGH A HOLE IN THE FLOOR.  PASSAGES EXIT TO THE SOUTH AND WEST.",
      "short": "YOU'RE IN CAVERN WITH WATERFALL.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 94
          }
        },
        {
          "isForced": false,
          "verbs": [
            27
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 92
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 91
          }
        }
      ]
    },
    "96": {
      "n": 96,
      "long": "YOU ARE IN THE SOFT ROOM.  THE WALLS ARE COVERED WITH HEAVY CURTAINS,\nTHE FLOOR WITH A THICK PILE CARPET.  MOSS COVERS THE CEILING.",
      "short": "YOU'RE IN SOFT ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 66
          }
        }
      ]
    },
    "97": {
      "n": 97,
      "long": "THIS IS THE ORIENTAL ROOM.  ANCIENT ORIENTAL CAVE DRAWINGS COVER THE\nWALLS.  A GENTLY SLOPING PASSAGE LEADS UPWARD TO THE NORTH, ANOTHER\nPASSAGE LEADS SE, AND A HANDS AND KNEES CRAWL LEADS WEST.",
      "short": "YOU'RE IN ORIENTAL ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 66
          }
        },
        {
          "isForced": false,
          "verbs": [
            44,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 72
          }
        },
        {
          "isForced": false,
          "verbs": [
            29,
            45,
            73
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 98
          }
        }
      ]
    },
    "98": {
      "n": 98,
      "long": "YOU ARE FOLLOWING A WIDE PATH AROUND THE OUTER EDGE OF A LARGE CAVERN.\nFAR BELOW, THROUGH A HEAVY WHITE MIST, STRANGE SPLASHING NOISES CAN BE\nHEARD.  THE MIST RISES UP THROUGH A FISSURE IN THE CEILING.  THE PATH\nEXITS TO THE SOUTH AND WEST.",
      "short": "YOU'RE IN MISTY CAVERN.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            72
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 97
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 99
          }
        }
      ]
    },
    "99": {
      "n": 99,
      "long": "YOU ARE IN AN ALCOVE.  A SMALL NW PATH SEEMS TO WIDEN AFTER A SHORT\nDISTANCE.  AN EXTREMELY TIGHT TUNNEL LEADS EAST.  IT LOOKS LIKE A VERY\nTIGHT SQUEEZE.  AN EERIE LIGHT CAN BE SEEN AT THE OTHER END.",
      "short": "YOU'RE IN ALCOVE.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            50,
            73
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 98
          }
        },
        {
          "isForced": false,
          "verbs": [
            43,
            23
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "special",
            "n": 301
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 100
          }
        }
      ]
    },
    "100": {
      "n": 100,
      "long": "YOU'RE IN A SMALL CHAMBER LIT BY AN EERIE GREEN LIGHT.  AN EXTREMELY\nNARROW TUNNEL EXITS TO THE WEST.  A DARK CORRIDOR LEADS NE.",
      "short": "YOU'RE IN PLOVER ROOM.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            23,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "special",
            "n": 301
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 99
          }
        },
        {
          "isForced": false,
          "verbs": [
            71
          ],
          "condition": [
            "carrying",
            59
          ],
          "action": {
            "type": "special",
            "n": 302
          }
        },
        {
          "isForced": false,
          "verbs": [
            71
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 33
          }
        },
        {
          "isForced": false,
          "verbs": [
            47,
            22
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 101
          }
        }
      ]
    },
    "101": {
      "n": 101,
      "long": "YOU'RE IN THE DARK-ROOM.  A CORRIDOR LEADING SOUTH IS THE ONLY EXIT.",
      "short": "YOU'RE IN DARK-ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            71,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 100
          }
        }
      ]
    },
    "102": {
      "n": 102,
      "long": "YOU ARE IN AN ARCHED HALL.  A CORAL PASSAGE ONCE CONTINUED UP AND EAST\nFROM HERE, BUT IS NOW BLOCKED BY DEBRIS.  THE AIR SMELLS OF SEA WATER.",
      "short": "YOU'RE IN ARCHED HALL.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30,
            74,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 103
          }
        }
      ]
    },
    "103": {
      "n": 103,
      "long": "YOU'RE IN A LARGE ROOM CARVED OUT OF SEDIMENTARY ROCK.  THE FLOOR AND\nWALLS ARE LITTERED WITH BITS OF SHELLS IMBEDDED IN THE STONE.  A\nSHALLOW PASSAGE PROCEEDS DOWNWARD, AND A SOMEWHAT STEEPER ONE LEADS\nUP.  A LOW HANDS AND KNEES PASSAGE ENTERS FROM THE SOUTH.",
      "short": "YOU'RE IN SHELL ROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            38
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 102
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 104
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            "carrying",
            14
          ],
          "action": {
            "type": "message",
            "n": 118
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            "carrying",
            15
          ],
          "action": {
            "type": "message",
            "n": 119
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 64
          }
        }
      ]
    },
    "104": {
      "n": 104,
      "long": "YOU ARE IN A LONG SLOPING CORRIDOR WITH RAGGED SHARP WALLS.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            74
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 103
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 105
          }
        }
      ]
    },
    "105": {
      "n": 105,
      "long": "YOU ARE IN A CUL-DE-SAC ABOUT EIGHT FEET ACROSS.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 104
          }
        },
        {
          "isForced": false,
          "verbs": [
            74
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 103
          }
        }
      ]
    },
    "106": {
      "n": 106,
      "long": "YOU ARE IN AN ANTEROOM LEADING TO A LARGE PASSAGE TO THE EAST.  SMALL\nPASSAGES GO WEST AND UP.  THE REMNANTS OF RECENT DIGGING ARE EVIDENT.\nA SIGN IN MIDAIR HERE SAYS \"CAVE UNDER CONSTRUCTION BEYOND THIS POINT.\nPROCEED AT OWN RISK.  [WITT CONSTRUCTION COMPANY]\"",
      "short": "YOU'RE IN ANTEROOM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 64
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 65
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 108
          }
        }
      ]
    },
    "107": {
      "n": 107,
      "long": "YOU ARE IN A MAZE OF TWISTY LITTLE PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 61
          }
        }
      ]
    },
    "108": {
      "n": 108,
      "long": "YOU ARE AT WITT'S END.  PASSAGES LEAD OFF IN *ALL* DIRECTIONS.",
      "short": "YOU'RE AT WITT'S END.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            45,
            46,
            47,
            48,
            49,
            50,
            29,
            30
          ],
          "condition": [
            "%",
            95
          ],
          "action": {
            "type": "message",
            "n": 56
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 106
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 126
          }
        }
      ]
    },
    "109": {
      "n": 109,
      "long": "YOU ARE IN A NORTH/SOUTH CANYON ABOUT 25 FEET ACROSS.  THE FLOOR IS\nCOVERED BY WHITE MIST SEEPING IN FROM THE NORTH.  THE WALLS EXTEND\nUPWARD FOR WELL OVER 100 FEET.  SUSPENDED FROM SOME UNSEEN POINT FAR\nABOVE YOU, AN ENORMOUS TWO-SIDED MIRROR IS HANGING PARALLEL TO AND\nMIDWAY BETWEEN THE CANYON WALLS.  (THE MIRROR IS OBVIOUSLY PROVIDED\nFOR THE USE OF THE DWARVES, WHO AS YOU KNOW, ARE EXTREMELY VAIN.)  A\nSMALL WINDOW CAN BE SEEN IN EITHER WALL, SOME FIFTY FEET UP.",
      "short": "YOU'RE IN MIRROR CANYON.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 69
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            75
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 113
          }
        }
      ]
    },
    "110": {
      "n": 110,
      "long": "YOU'RE AT A LOW WINDOW OVERLOOKING A HUGE PIT, WHICH EXTENDS UP OUT OF\nSIGHT.  A FLOOR IS INDISTINCTLY VISIBLE OVER 50 FEET BELOW.  TRACES OF\nWHITE MIST COVER THE FLOOR OF THE PIT, BECOMING THICKER TO THE LEFT.\nMARKS IN THE DUST AROUND THE WINDOW WOULD SEEM TO INDICATE THAT\nSOMEONE HAS BEEN HERE RECENTLY.  DIRECTLY ACROSS THE PIT FROM YOU AND\n25 FEET AWAY THERE IS A SIMILAR WINDOW LOOKING INTO A LIGHTED ROOM.  A\nSHADOWY FIGURE CAN BE SEEN THERE PEERING BACK AT YOU.",
      "short": "YOU'RE AT WINDOW ON PIT.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 71
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 20
          }
        }
      ]
    },
    "111": {
      "n": 111,
      "long": "A LARGE STALACTITE EXTENDS FROM THE ROOF AND ALMOST REACHES THE FLOOR\nBELOW.  YOU COULD CLIMB DOWN IT, AND JUMP FROM IT TO THE FLOOR, BUT\nHAVING DONE SO YOU WOULD BE UNABLE TO REACH IT TO CLIMB BACK UP.",
      "short": "YOU'RE AT TOP OF STALACTITE.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 70
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            39,
            56
          ],
          "condition": [
            "%",
            40
          ],
          "action": {
            "type": "room",
            "n": 50
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            "%",
            50
          ],
          "action": {
            "type": "room",
            "n": 53
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 45
          }
        }
      ]
    },
    "112": {
      "n": 112,
      "long": "YOU ARE IN A LITTLE MAZE OF TWISTING PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 140
          }
        }
      ]
    },
    "113": {
      "n": 113,
      "long": "YOU ARE AT THE EDGE OF A LARGE UNDERGROUND RESERVOIR.  AN OPAQUE CLOUD\nOF WHITE MIST FILLS THE ROOM AND RISES RAPIDLY UPWARD.  THE LAKE IS\nFED BY A STREAM, WHICH TUMBLES OUT OF A HOLE IN THE WALL ABOUT 10 FEET\nOVERHEAD AND SPLASHES NOISILY INTO THE WATER SOMEWHERE WITHIN THE\nMIST.  THE ONLY PASSAGE GOES BACK TOWARD THE SOUTH.",
      "short": "YOU'RE AT RESERVOIR.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": 21,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 109
          }
        }
      ]
    },
    "114": {
      "n": 114,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 84
          }
        }
      ]
    },
    "115": {
      "n": 115,
      "long": "YOU ARE AT THE NORTHEAST END OF AN IMMENSE ROOM, EVEN LARGER THAN THE\nGIANT ROOM.  IT APPEARS TO BE A REPOSITORY FOR THE \"ADVENTURE\"\nPROGRAM.  MASSIVE TORCHES FAR OVERHEAD BATHE THE ROOM WITH SMOKY\nYELLOW LIGHT.  SCATTERED ABOUT YOU CAN BE SEEN A PILE OF BOTTLES (ALL\nOF THEM EMPTY), A NURSERY OF YOUNG BEANSTALKS MURMURING QUIETLY, A BED\nOF OYSTERS, A BUNDLE OF BLACK RODS WITH RUSTY STARS ON THEIR ENDS, AND\nA COLLECTION OF BRASS LANTERNS.  OFF TO ONE SIDE A GREAT MANY DWARVES\nARE SLEEPING ON THE FLOOR, SNORING LOUDLY.  A SIGN NEARBY READS: \"DO\nNOT DISTURB THE DWARVES!\"  AN IMMENSE MIRROR IS HANGING AGAINST ONE\nWALL, AND STRETCHES TO THE OTHER END OF THE ROOM, WHERE VARIOUS OTHER\nSUNDRY OBJECTS CAN BE GLIMPSED DIMLY IN THE DISTANCE.",
      "short": "YOU'RE AT NE END.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 116
          }
        }
      ]
    },
    "116": {
      "n": 116,
      "long": "YOU ARE AT THE SOUTHWEST END OF THE REPOSITORY.  TO ONE SIDE IS A PIT\nFULL OF FIERCE GREEN SNAKES.  ON THE OTHER SIDE IS A ROW OF SMALL\nWICKER CAGES, EACH OF WHICH CONTAINS A LITTLE SULKING BIRD.  IN ONE\nCORNER IS A BUNDLE OF BLACK RODS WITH RUSTY MARKS ON THEIR ENDS.  A\nLARGE NUMBER OF VELVET PILLOWS ARE SCATTERED ABOUT ON THE FLOOR.  A\nVAST MIRROR STRETCHES OFF TO THE NORTHEAST.  AT YOUR FEET IS A LARGE\nSTEEL GRATE, NEXT TO WHICH IS A SIGN WHICH READS, \"TREASURE VAULT.\nKEYS IN MAIN OFFICE.\"",
      "short": "YOU'RE AT SW END.",
      "isLight": true,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 115
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 93
          }
        }
      ]
    },
    "117": {
      "n": 117,
      "long": "YOU ARE ON ONE SIDE OF A LARGE, DEEP CHASM.  A HEAVY WHITE MIST RISING\nUP FROM BELOW OBSCURES ALL VIEW OF THE FAR SIDE.  A SW PATH LEADS AWAY\nFROM THE CHASM INTO A WINDING CORRIDOR.",
      "short": "YOU'RE ON SW SIDE OF CHASM.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 118
          }
        },
        {
          "isForced": false,
          "verbs": [
            41,
            42,
            69,
            47
          ],
          "condition": [
            "carrying_or_in_room_with",
            33
          ],
          "action": {
            "type": "message",
            "n": 160
          }
        },
        {
          "isForced": false,
          "verbs": [
            41
          ],
          "condition": [
            "prop!=",
            32,
            0
          ],
          "action": {
            "type": "message",
            "n": 161
          }
        },
        {
          "isForced": false,
          "verbs": [
            41
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "special",
            "n": 303
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            "prop!=",
            32,
            0
          ],
          "action": {
            "type": "room",
            "n": 21
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 96
          }
        }
      ]
    },
    "118": {
      "n": 118,
      "long": "YOU ARE IN A LONG WINDING CORRIDOR SLOPING OUT OF SIGHT IN BOTH\nDIRECTIONS.",
      "short": "YOU'RE IN SLOPING CORRIDOR.",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 72
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 117
          }
        }
      ]
    },
    "119": {
      "n": 119,
      "long": "YOU ARE IN A SECRET CANYON WHICH EXITS TO THE NORTH AND EAST.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 69
          }
        },
        {
          "isForced": false,
          "verbs": [
            43,
            7
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 153
          }
        }
      ]
    },
    "120": {
      "n": 120,
      "long": "YOU ARE IN A SECRET CANYON WHICH EXITS TO THE NORTH AND EAST.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 69
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 74
          }
        }
      ]
    },
    "121": {
      "n": 121,
      "long": "YOU ARE IN A SECRET CANYON WHICH EXITS TO THE NORTH AND EAST.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 74
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            7
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 153
          }
        }
      ]
    },
    "122": {
      "n": 122,
      "long": "YOU ARE ON THE FAR SIDE OF THE CHASM.  A NE PATH LEADS AWAY FROM THE\nCHASM ON THIS SIDE.",
      "short": "YOU'RE ON NE SIDE OF CHASM.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 123
          }
        },
        {
          "isForced": false,
          "verbs": [
            41,
            42,
            69,
            49
          ],
          "condition": [
            "carrying_or_in_room_with",
            33
          ],
          "action": {
            "type": "message",
            "n": 160
          }
        },
        {
          "isForced": false,
          "verbs": [
            41
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "special",
            "n": 303
          }
        },
        {
          "isForced": false,
          "verbs": [
            39
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 96
          }
        },
        {
          "isForced": false,
          "verbs": [
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        },
        {
          "isForced": false,
          "verbs": [
            40
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 129
          }
        }
      ]
    },
    "123": {
      "n": 123,
      "long": "YOU'RE IN A LONG EAST/WEST CORRIDOR.  A FAINT RUMBLING NOISE CAN BE\nHEARD IN THE DISTANCE.",
      "short": "YOU'RE IN CORRIDOR.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 122
          }
        },
        {
          "isForced": false,
          "verbs": [
            43,
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        },
        {
          "isForced": false,
          "verbs": [
            40
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 129
          }
        }
      ]
    },
    "124": {
      "n": 124,
      "long": "THE PATH FORKS HERE.  THE LEFT FORK LEADS NORTHEAST.  A DULL RUMBLING\nSEEMS TO GET LOUDER IN THAT DIRECTION.  THE RIGHT FORK LEADS SOUTHEAST\nDOWN A GENTLE SLOPE.  THE MAIN CORRIDOR ENTERS FROM THE WEST.",
      "short": "YOU'RE AT FORK IN PATH.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 123
          }
        },
        {
          "isForced": false,
          "verbs": [
            47,
            36
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 125
          }
        },
        {
          "isForced": false,
          "verbs": [
            48,
            37,
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 128
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        },
        {
          "isForced": false,
          "verbs": [
            40
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 129
          }
        }
      ]
    },
    "125": {
      "n": 125,
      "long": "THE WALLS ARE QUITE WARM HERE.  FROM THE NORTH CAN BE HEARD A STEADY\nROAR, SO LOUD THAT THE ENTIRE CAVE SEEMS TO BE TREMBLING.  ANOTHER\nPASSAGE LEADS SOUTH, AND A LOW CRAWL GOES EAST.",
      "short": "YOU'RE AT JUNCTION WITH WARM WALLS.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            45,
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        },
        {
          "isForced": false,
          "verbs": [
            43,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 127
          }
        }
      ]
    },
    "126": {
      "n": 126,
      "long": "YOU ARE ON THE EDGE OF A BREATH-TAKING VIEW.  FAR BELOW YOU IS AN\nACTIVE VOLCANO, FROM WHICH GREAT GOUTS OF MOLTEN LAVA COME SURGING\nOUT, CASCADING BACK DOWN INTO THE DEPTHS.  THE GLOWING ROCK FILLS THE\nFARTHEST REACHES OF THE CAVERN WITH A BLOOD-RED GLARE, GIVING EVERY-\nTHING AN EERIE, MACABRE APPEARANCE.  THE AIR IS FILLED WITH FLICKERING\nSPARKS OF ASH AND A HEAVY SMELL OF BRIMSTONE.  THE WALLS ARE HOT TO\nTHE TOUCH, AND THE THUNDERING OF THE VOLCANO DROWNS OUT ALL OTHER\nSOUNDS.  EMBEDDED IN THE JAGGED ROOF FAR OVERHEAD ARE MYRIAD TWISTED\nFORMATIONS COMPOSED OF PURE WHITE ALABASTER, WHICH SCATTER THE MURKY\nLIGHT INTO SINISTER APPARITIONS UPON THE WALLS.  TO ONE SIDE IS A DEEP\nGORGE, FILLED WITH A BIZARRE CHAOS OF TORTURED ROCK WHICH SEEMS TO\nHAVE BEEN CRAFTED BY THE DEVIL HIMSELF.  AN IMMENSE RIVER OF FIRE\nCRASHES OUT FROM THE DEPTHS OF THE VOLCANO, BURNS ITS WAY THROUGH THE\nGORGE, AND PLUMMETS INTO A BOTTOMLESS PIT FAR OFF TO YOUR LEFT.  TO\nTHE RIGHT, AN IMMENSE GEYSER OF BLISTERING STEAM ERUPTS CONTINUOUSLY\nFROM A BARREN ISLAND IN THE CENTER OF A SULFUROUS LAKE, WHICH BUBBLES\nOMINOUSLY.  THE FAR RIGHT WALL IS AFLAME WITH AN INCANDESCENCE OF ITS\nOWN, WHICH LENDS AN ADDITIONAL INFERNAL SPLENDOR TO THE ALREADY\nHELLISH SCENE.  A DARK, FOREBODING PASSAGE EXITS TO THE SOUTH.",
      "short": "YOU'RE AT BREATH-TAKING VIEW.",
      "isLight": true,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            46,
            23,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 125
          }
        },
        {
          "isForced": false,
          "verbs": [
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            30,
            39
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "message",
            "n": 110
          }
        }
      ]
    },
    "127": {
      "n": 127,
      "long": "YOU ARE IN A SMALL CHAMBER FILLED WITH LARGE BOULDERS.  THE WALLS ARE\nVERY WARM, CAUSING THE AIR IN THE ROOM TO BE ALMOST STIFLING FROM THE\nHEAT.  THE ONLY EXIT IS A CRAWL HEADING WEST, THROUGH WHICH IS COMING\nA LOW RUMBLING.",
      "short": "YOU'RE IN CHAMBER OF BOULDERS.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            11,
            17
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 125
          }
        },
        {
          "isForced": false,
          "verbs": [
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        }
      ]
    },
    "128": {
      "n": 128,
      "long": "YOU ARE WALKING ALONG A GENTLY SLOPING NORTH/SOUTH PASSAGE LINED WITH\nODDLY SHAPED LIMESTONE FORMATIONS.",
      "short": "YOU'RE IN LIMESTONE PASSAGE.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45,
            29,
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            46,
            30,
            40
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 129
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        }
      ]
    },
    "129": {
      "n": 129,
      "long": "YOU ARE STANDING AT THE ENTRANCE TO A LARGE, BARREN ROOM.  A SIGN\nPOSTED ABOVE THE ENTRANCE READS:  \"CAUTION!  BEAR IN ROOM!\"",
      "short": "YOU'RE IN FRONT OF BARREN ROOM.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 128
          }
        },
        {
          "isForced": false,
          "verbs": [
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            43,
            19,
            40,
            3
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 130
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        }
      ]
    },
    "130": {
      "n": 130,
      "long": "YOU ARE INSIDE A BARREN ROOM.  THE CENTER OF THE ROOM IS COMPLETELY\nEMPTY EXCEPT FOR SOME DUST.  MARKS IN THE DUST LEAD AWAY TOWARD THE\nFAR END OF THE ROOM.  THE ONLY EXIT IS THE WAY YOU CAME IN.",
      "short": "YOU'RE IN BARREN ROOM.",
      "isLight": false,
      "isForbiddenToPirate": true,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 129
          }
        },
        {
          "isForced": false,
          "verbs": [
            77
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 124
          }
        },
        {
          "isForced": false,
          "verbs": [
            28
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 126
          }
        }
      ]
    },
    "131": {
      "n": 131,
      "long": "YOU ARE IN A MAZE OF TWISTING LITTLE PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "132": {
      "n": 132,
      "long": "YOU ARE IN A LITTLE MAZE OF TWISTY PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "133": {
      "n": 133,
      "long": "YOU ARE IN A TWISTING MAZE OF LITTLE PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "134": {
      "n": 134,
      "long": "YOU ARE IN A TWISTING LITTLE MAZE OF PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "135": {
      "n": 135,
      "long": "YOU ARE IN A TWISTY LITTLE MAZE OF PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "136": {
      "n": 136,
      "long": "YOU ARE IN A TWISTY MAZE OF LITTLE PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "137": {
      "n": 137,
      "long": "YOU ARE IN A LITTLE TWISTY MAZE OF PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "138": {
      "n": 138,
      "long": "YOU ARE IN A MAZE OF LITTLE TWISTING PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 139
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "139": {
      "n": 139,
      "long": "YOU ARE IN A MAZE OF LITTLE TWISTY PASSAGES, ALL DIFFERENT.",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            49
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 107
          }
        },
        {
          "isForced": false,
          "verbs": [
            50
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 131
          }
        },
        {
          "isForced": false,
          "verbs": [
            43
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 132
          }
        },
        {
          "isForced": false,
          "verbs": [
            44
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 133
          }
        },
        {
          "isForced": false,
          "verbs": [
            45
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 134
          }
        },
        {
          "isForced": false,
          "verbs": [
            30
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 135
          }
        },
        {
          "isForced": false,
          "verbs": [
            48
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 136
          }
        },
        {
          "isForced": false,
          "verbs": [
            29
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 137
          }
        },
        {
          "isForced": false,
          "verbs": [
            46
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 138
          }
        },
        {
          "isForced": false,
          "verbs": [
            47
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    },
    "140": {
      "n": 140,
      "long": "DEAD END",
      "short": "",
      "isLight": false,
      "isForbiddenToPirate": false,
      "liquid": null,
      "moves": [
        {
          "isForced": false,
          "verbs": [
            45,
            11
          ],
          "condition": [
            null
          ],
          "action": {
            "type": "room",
            "n": 112
          }
        }
      ]
    }
  },
  "objects": {
    "1": {
      "n": 1,
      "names": [
        "keys",
        "key"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "SET OF KEYS",
      "messages": {
        "0": "THERE ARE SOME KEYS ON THE GROUND HERE."
      },
      "startingRooms": [
        3
      ]
    },
    "2": {
      "n": 2,
      "names": [
        "lamp",
        "headlamp",
        "lantern"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "BRASS LANTERN",
      "messages": {
        "0": "THERE IS A SHINY BRASS LAMP NEARBY.",
        "1": "THERE IS A LAMP SHINING NEARBY."
      },
      "startingRooms": [
        3
      ]
    },
    "3": {
      "n": 3,
      "names": [
        "grate"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*GRATE",
      "messages": {
        "0": "THE GRATE IS LOCKED.",
        "1": "THE GRATE IS OPEN."
      },
      "startingRooms": [
        8,
        9
      ]
    },
    "4": {
      "n": 4,
      "names": [
        "cage"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "WICKER CAGE",
      "messages": {
        "0": "THERE IS A SMALL WICKER CAGE DISCARDED NEARBY."
      },
      "startingRooms": [
        10
      ]
    },
    "5": {
      "n": 5,
      "names": [
        "rod"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "BLACK ROD",
      "messages": {
        "0": "A THREE FOOT BLACK ROD WITH A RUSTY STAR ON AN END LIES NEARBY."
      },
      "startingRooms": [
        11
      ]
    },
    "6": {
      "n": 6,
      "names": [
        "rod"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "BLACK ROD",
      "messages": {
        "0": "A THREE FOOT BLACK ROD WITH A RUSTY MARK ON AN END LIES NEARBY."
      },
      "startingRooms": []
    },
    "7": {
      "n": 7,
      "names": [
        "steps"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*STEPS",
      "messages": {
        "0": "ROUGH STONE STEPS LEAD DOWN THE PIT.",
        "1": "ROUGH STONE STEPS LEAD UP THE DOME."
      },
      "startingRooms": [
        14,
        15
      ]
    },
    "8": {
      "n": 8,
      "names": [
        "bird"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "LITTLE BIRD IN CAGE",
      "messages": {
        "0": "A CHEERFUL LITTLE BIRD IS SITTING HERE SINGING.",
        "1": "THERE IS A LITTLE BIRD IN THE CAGE."
      },
      "startingRooms": [
        13
      ]
    },
    "9": {
      "n": 9,
      "names": [
        "door"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*RUSTY DOOR",
      "messages": {
        "0": "THE WAY NORTH IS BARRED BY A MASSIVE, RUSTY, IRON DOOR.",
        "1": "THE WAY NORTH LEADS THROUGH A MASSIVE, RUSTY, IRON DOOR."
      },
      "startingRooms": [
        94
      ]
    },
    "10": {
      "n": 10,
      "names": [
        "pillow",
        "velvet"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "VELVET PILLOW",
      "messages": {
        "0": "A SMALL VELVET PILLOW LIES ON THE FLOOR."
      },
      "startingRooms": [
        96
      ]
    },
    "11": {
      "n": 11,
      "names": [
        "snake"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*SNAKE",
      "messages": {
        "0": "A HUGE GREEN FIERCE SNAKE BARS THE WAY!",
        "1": ""
      },
      "startingRooms": [
        19
      ]
    },
    "12": {
      "n": 12,
      "names": [
        "fissure"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*FISSURE",
      "messages": {
        "0": "",
        "1": "A CRYSTAL BRIDGE NOW SPANS THE FISSURE.",
        "2": "THE CRYSTAL BRIDGE HAS VANISHED!"
      },
      "startingRooms": [
        17,
        27
      ]
    },
    "13": {
      "n": 13,
      "names": [
        "tablet"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*STONE TABLET",
      "messages": {
        "0": "A MASSIVE STONE TABLET IMBEDDED IN THE WALL READS:\n\"CONGRATULATIONS ON BRINGING LIGHT INTO THE DARK-ROOM!\""
      },
      "startingRooms": [
        101
      ]
    },
    "14": {
      "n": 14,
      "names": [
        "clam"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "GIANT CLAM  >GRUNT!<",
      "messages": {
        "0": "THERE IS AN ENORMOUS CLAM HERE WITH ITS SHELL TIGHTLY CLOSED."
      },
      "startingRooms": [
        103
      ]
    },
    "15": {
      "n": 15,
      "names": [
        "oyster"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "GIANT OYSTER  >GROAN!<",
      "messages": {
        "0": "THERE IS AN ENORMOUS OYSTER HERE WITH ITS SHELL TIGHTLY CLOSED.",
        "1": "INTERESTING.  THERE SEEMS TO BE SOMETHING WRITTEN ON THE UNDERSIDE OF\nTHE OYSTER."
      },
      "startingRooms": []
    },
    "16": {
      "n": 16,
      "names": [
        "magazine",
        "issue",
        "spelunker",
        "\"spel"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "\"SPELUNKER TODAY\"",
      "messages": {
        "0": "THERE ARE A FEW RECENT ISSUES OF \"SPELUNKER TODAY\" MAGAZINE HERE."
      },
      "startingRooms": [
        106
      ]
    },
    "17": {
      "n": 17,
      "names": [
        "dwarf",
        "dwarves"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "",
      "messages": {},
      "startingRooms": []
    },
    "18": {
      "n": 18,
      "names": [
        "knife",
        "knives"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "",
      "messages": {},
      "startingRooms": []
    },
    "19": {
      "n": 19,
      "names": [
        "food",
        "rations"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "TASTY FOOD",
      "messages": {
        "0": "THERE IS FOOD HERE."
      },
      "startingRooms": [
        3
      ]
    },
    "20": {
      "n": 20,
      "names": [
        "bottle",
        "jar"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "SMALL BOTTLE",
      "messages": {
        "0": "THERE IS A BOTTLE OF WATER HERE.",
        "1": "THERE IS AN EMPTY BOTTLE HERE.",
        "2": "THERE IS A BOTTLE OF OIL HERE."
      },
      "startingRooms": [
        3
      ]
    },
    "21": {
      "n": 21,
      "names": [
        "water",
        "h2o"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "WATER IN THE BOTTLE",
      "messages": {},
      "startingRooms": []
    },
    "22": {
      "n": 22,
      "names": [
        "oil"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "OIL IN THE BOTTLE",
      "messages": {},
      "startingRooms": []
    },
    "23": {
      "n": 23,
      "names": [
        "mirror"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*MIRROR",
      "messages": {
        "0": ""
      },
      "startingRooms": [
        109
      ]
    },
    "24": {
      "n": 24,
      "names": [
        "plant",
        "beanstalk"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*PLANT",
      "messages": {
        "0": "THERE IS A TINY LITTLE PLANT IN THE PIT, MURMURING \"WATER, WATER, ...\"",
        "1": "THE PLANT SPURTS INTO FURIOUS GROWTH FOR A FEW SECONDS.",
        "2": "THERE IS A 12-FOOT-TALL BEANSTALK STRETCHING UP OUT OF THE PIT,\nBELLOWING \"WATER!! WATER!!\"",
        "3": "THE PLANT GROWS EXPLOSIVELY, ALMOST FILLING THE BOTTOM OF THE PIT.",
        "4": "THERE IS A GIGANTIC BEANSTALK STRETCHING ALL THE WAY UP TO THE HOLE.",
        "5": "YOU'VE OVER-WATERED THE PLANT!  IT'S SHRIVELING UP!  IT'S, IT'S..."
      },
      "startingRooms": [
        25
      ]
    },
    "25": {
      "n": 25,
      "names": [
        "plant"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*PHONY PLANT (SEEN IN TWOPIT ROOM ONLY WHEN TALL ENOUGH)",
      "messages": {
        "0": "",
        "1": "THE TOP OF A 12-FOOT-TALL BEANSTALK IS POKING OUT OF THE WEST PIT.",
        "2": "THERE IS A HUGE BEANSTALK GROWING OUT OF THE WEST PIT UP TO THE HOLE."
      },
      "startingRooms": [
        23,
        67
      ]
    },
    "26": {
      "n": 26,
      "names": [
        "stalactite"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*STALACTITE",
      "messages": {
        "0": ""
      },
      "startingRooms": [
        111
      ]
    },
    "27": {
      "n": 27,
      "names": [
        "shadow",
        "figure"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*SHADOWY FIGURE",
      "messages": {
        "0": "THE SHADOWY FIGURE SEEMS TO BE TRYING TO ATTRACT YOUR ATTENTION."
      },
      "startingRooms": [
        35,
        110
      ]
    },
    "28": {
      "n": 28,
      "names": [
        "axe"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "DWARF'S AXE",
      "messages": {
        "0": "THERE IS A LITTLE AXE HERE.",
        "1": "THERE IS A LITTLE AXE LYING BESIDE THE BEAR."
      },
      "startingRooms": []
    },
    "29": {
      "n": 29,
      "names": [
        "drawings"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*CAVE DRAWINGS",
      "messages": {
        "0": ""
      },
      "startingRooms": [
        97
      ]
    },
    "30": {
      "n": 30,
      "names": [
        "pirate"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*PIRATE",
      "messages": {
        "0": ""
      },
      "startingRooms": []
    },
    "31": {
      "n": 31,
      "names": [
        "dragon"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*DRAGON",
      "messages": {
        "0": "A HUGE GREEN FIERCE DRAGON BARS THE WAY!",
        "1": "CONGRATULATIONS!  YOU HAVE JUST VANQUISHED A DRAGON WITH YOUR BARE\nHANDS!  (UNBELIEVABLE, ISN'T IT?)",
        "2": "THE BODY OF A HUGE GREEN DEAD DRAGON IS LYING OFF TO ONE SIDE."
      },
      "startingRooms": [
        119,
        121
      ]
    },
    "32": {
      "n": 32,
      "names": [
        "chasm"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*CHASM",
      "messages": {
        "0": "A RICKETY WOODEN BRIDGE EXTENDS ACROSS THE CHASM, VANISHING INTO THE\nMIST.  A SIGN POSTED ON THE BRIDGE READS, \"STOP! PAY TROLL!\"",
        "1": "THE WRECKAGE OF A BRIDGE (AND A DEAD BEAR) CAN BE SEEN AT THE BOTTOM\nOF THE CHASM."
      },
      "startingRooms": [
        117,
        122
      ]
    },
    "33": {
      "n": 33,
      "names": [
        "troll"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*TROLL",
      "messages": {
        "0": "A BURLY TROLL STANDS BY THE BRIDGE AND INSISTS YOU THROW HIM A\nTREASURE BEFORE YOU MAY CROSS.",
        "1": "THE TROLL STEPS OUT FROM BENEATH THE BRIDGE AND BLOCKS YOUR WAY.",
        "2": ""
      },
      "startingRooms": [
        117,
        122
      ]
    },
    "34": {
      "n": 34,
      "names": [
        "troll"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "*PHONY TROLL",
      "messages": {
        "0": "THE TROLL IS NOWHERE TO BE SEEN."
      },
      "startingRooms": [
        0
      ]
    },
    "35": {
      "n": 35,
      "names": [
        "bear"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": ">$<  (BEAR USES RTEXT 141)",
      "messages": {
        "0": "THERE IS A FEROCIOUS CAVE BEAR EYING YOU FROM THE FAR END OF THE ROOM!",
        "1": "THERE IS A GENTLE CAVE BEAR SITTING PLACIDLY IN ONE CORNER.",
        "2": "THERE IS A CONTENTED-LOOKING BEAR WANDERING ABOUT NEARBY.",
        "3": ""
      },
      "startingRooms": [
        130
      ]
    },
    "36": {
      "n": 36,
      "names": [
        "message"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*MESSAGE IN SECOND MAZE",
      "messages": {
        "0": "THERE IS A MESSAGE SCRAWLED IN THE DUST IN A FLOWERY SCRIPT, READING:\n\"THIS IS NOT THE MAZE WHERE THE PIRATE LEAVES HIS TREASURE CHEST.\""
      },
      "startingRooms": []
    },
    "37": {
      "n": 37,
      "names": [
        "volcano",
        "geyser"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*VOLCANO AND/OR GEYSER",
      "messages": {
        "0": ""
      },
      "startingRooms": [
        126
      ]
    },
    "38": {
      "n": 38,
      "names": [
        "machine",
        "vending"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*VENDING MACHINE",
      "messages": {
        "0": "THERE IS A MASSIVE VENDING MACHINE HERE.  THE INSTRUCTIONS ON IT READ:\n\"DROP COINS HERE TO RECEIVE FRESH BATTERIES.\""
      },
      "startingRooms": [
        140
      ]
    },
    "39": {
      "n": 39,
      "names": [
        "batteries"
      ],
      "isFixed": false,
      "isTreasure": false,
      "inventoryMessage": "BATTERIES",
      "messages": {
        "0": "THERE ARE FRESH BATTERIES HERE.",
        "1": "SOME WORN-OUT BATTERIES HAVE BEEN DISCARDED NEARBY."
      },
      "startingRooms": []
    },
    "40": {
      "n": 40,
      "names": [
        "carpet",
        "moss"
      ],
      "isFixed": true,
      "isTreasure": false,
      "inventoryMessage": "*CARPET AND/OR MOSS",
      "messages": {
        "0": ""
      },
      "startingRooms": [
        96
      ]
    },
    "50": {
      "n": 50,
      "names": [
        "gold",
        "nuggets"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "LARGE GOLD NUGGET",
      "messages": {
        "0": "THERE IS A LARGE SPARKLING NUGGET OF GOLD HERE!"
      },
      "startingRooms": [
        18
      ]
    },
    "51": {
      "n": 51,
      "names": [
        "diamonds"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "SEVERAL DIAMONDS",
      "messages": {
        "0": "THERE ARE DIAMONDS HERE!"
      },
      "startingRooms": [
        27
      ]
    },
    "52": {
      "n": 52,
      "names": [
        "silver",
        "bars"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "BARS OF SILVER",
      "messages": {
        "0": "THERE ARE BARS OF SILVER HERE!"
      },
      "startingRooms": [
        28
      ]
    },
    "53": {
      "n": 53,
      "names": [
        "jewelry"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "PRECIOUS JEWELRY",
      "messages": {
        "0": "THERE IS PRECIOUS JEWELRY HERE!"
      },
      "startingRooms": [
        29
      ]
    },
    "54": {
      "n": 54,
      "names": [
        "coins"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "RARE COINS",
      "messages": {
        "0": "THERE ARE MANY COINS HERE!"
      },
      "startingRooms": [
        30
      ]
    },
    "55": {
      "n": 55,
      "names": [
        "chest",
        "box",
        "treasure"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "TREASURE CHEST",
      "messages": {
        "0": "THE PIRATE'S TREASURE CHEST IS HERE!"
      },
      "startingRooms": []
    },
    "56": {
      "n": 56,
      "names": [
        "eggs",
        "egg",
        "nest"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "GOLDEN EGGS",
      "messages": {
        "0": "THERE IS A LARGE NEST HERE, FULL OF GOLDEN EGGS!",
        "1": "THE NEST OF GOLDEN EGGS HAS VANISHED!",
        "2": "DONE!"
      },
      "startingRooms": [
        92
      ]
    },
    "57": {
      "n": 57,
      "names": [
        "trident"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "JEWELED TRIDENT",
      "messages": {
        "0": "THERE IS A JEWEL-ENCRUSTED TRIDENT HERE!"
      },
      "startingRooms": [
        95
      ]
    },
    "58": {
      "n": 58,
      "names": [
        "vase",
        "ming",
        "shards",
        "pottery"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "MING VASE",
      "messages": {
        "0": "THERE IS A DELICATE, PRECIOUS, MING VASE HERE!",
        "1": "THE VASE IS NOW RESTING, DELICATELY, ON A VELVET PILLOW.",
        "2": "THE FLOOR IS LITTERED WITH WORTHLESS SHARDS OF POTTERY.",
        "3": "THE MING VASE DROPS WITH A DELICATE CRASH."
      },
      "startingRooms": [
        97
      ]
    },
    "59": {
      "n": 59,
      "names": [
        "emerald"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "EGG-SIZED EMERALD",
      "messages": {
        "0": "THERE IS AN EMERALD HERE THE SIZE OF A PLOVER'S EGG!"
      },
      "startingRooms": [
        100
      ]
    },
    "60": {
      "n": 60,
      "names": [
        "platinum",
        "pyramid"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "PLATINUM PYRAMID",
      "messages": {
        "0": "THERE IS A PLATINUM PYRAMID HERE, 8 INCHES ON A SIDE!"
      },
      "startingRooms": [
        101
      ]
    },
    "61": {
      "n": 61,
      "names": [
        "pearl"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "GLISTENING PEARL",
      "messages": {
        "0": "OFF TO ONE SIDE LIES A GLISTENING PEARL!"
      },
      "startingRooms": []
    },
    "62": {
      "n": 62,
      "names": [
        "rug",
        "persian"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "PERSIAN RUG",
      "messages": {
        "0": "THERE IS A PERSIAN RUG SPREAD OUT ON THE FLOOR!",
        "1": "THE DRAGON IS SPRAWLED OUT ON A PERSIAN RUG!!"
      },
      "startingRooms": [
        119,
        121
      ]
    },
    "63": {
      "n": 63,
      "names": [
        "spices"
      ],
      "isFixed": false,
      "isTreasure": true,
      "inventoryMessage": "RARE SPICES",
      "messages": {
        "0": "THERE ARE RARE SPICES HERE!"
      },
      "startingRooms": [
        127
      ]
    },
    "64": {
      "n": 64,
      "names": [
        "chain"
      ],
      "isFixed": true,
      "isTreasure": true,
      "inventoryMessage": "GOLDEN CHAIN",
      "messages": {
        "0": "THERE IS A GOLDEN CHAIN LYING IN A HEAP ON THE FLOOR!",
        "1": "THE BEAR IS LOCKED TO THE WALL WITH A GOLDEN CHAIN!",
        "2": "THERE IS A GOLDEN CHAIN LOCKED TO THE WALL!"
      },
      "startingRooms": [
        130
      ]
    }
  },
  "vocabulary": {
    "2": {
      "n": 2,
      "kind": "travel",
      "words": [
        "road",
        "hill"
      ],
      "defaultMessage": null
    },
    "44": {
      "n": 44,
      "kind": "travel",
      "words": [
        "west",
        "w"
      ],
      "defaultMessage": null
    },
    "29": {
      "n": 29,
      "kind": "travel",
      "words": [
        "upward",
        "up",
        "u",
        "above",
        "ascend"
      ],
      "defaultMessage": null
    },
    "3": {
      "n": 3,
      "kind": "travel",
      "words": [
        "enter"
      ],
      "defaultMessage": null
    },
    "12": {
      "n": 12,
      "kind": "travel",
      "words": [
        "building",
        "house"
      ],
      "defaultMessage": null
    },
    "19": {
      "n": 19,
      "kind": "travel",
      "words": [
        "inward",
        "inside",
        "in"
      ],
      "defaultMessage": null
    },
    "43": {
      "n": 43,
      "kind": "travel",
      "words": [
        "east",
        "e"
      ],
      "defaultMessage": null
    },
    "5": {
      "n": 5,
      "kind": "travel",
      "words": [
        "downstream"
      ],
      "defaultMessage": null
    },
    "13": {
      "n": 13,
      "kind": "travel",
      "words": [
        "gully"
      ],
      "defaultMessage": null
    },
    "14": {
      "n": 14,
      "kind": "travel",
      "words": [
        "stream"
      ],
      "defaultMessage": null
    },
    "46": {
      "n": 46,
      "kind": "travel",
      "words": [
        "south",
        "s"
      ],
      "defaultMessage": null
    },
    "30": {
      "n": 30,
      "kind": "travel",
      "words": [
        "d",
        "downward",
        "down",
        "descend"
      ],
      "defaultMessage": null
    },
    "6": {
      "n": 6,
      "kind": "travel",
      "words": [
        "forest"
      ],
      "defaultMessage": null
    },
    "45": {
      "n": 45,
      "kind": "travel",
      "words": [
        "north",
        "n"
      ],
      "defaultMessage": null
    },
    "63": {
      "n": 63,
      "kind": "travel",
      "words": [
        "depression"
      ],
      "defaultMessage": null
    },
    "7": {
      "n": 7,
      "kind": "travel",
      "words": [
        "forward",
        "continue",
        "onward"
      ],
      "defaultMessage": null
    },
    "11": {
      "n": 11,
      "kind": "travel",
      "words": [
        "out",
        "outside",
        "exit",
        "leave"
      ],
      "defaultMessage": null
    },
    "32": {
      "n": 32,
      "kind": "travel",
      "words": [
        "outdoors"
      ],
      "defaultMessage": null
    },
    "62": {
      "n": 62,
      "kind": "travel",
      "words": [
        "xyzzy"
      ],
      "defaultMessage": null
    },
    "65": {
      "n": 65,
      "kind": "travel",
      "words": [
        "plugh"
      ],
      "defaultMessage": null
    },
    "4": {
      "n": 4,
      "kind": "travel",
      "words": [
        "upstream"
      ],
      "defaultMessage": null
    },
    "9": {
      "n": 9,
      "kind": "travel",
      "words": [
        "valley"
      ],
      "defaultMessage": null
    },
    "15": {
      "n": 15,
      "kind": "travel",
      "words": [
        "rock"
      ],
      "defaultMessage": null
    },
    "16": {
      "n": 16,
      "kind": "travel",
      "words": [
        "bed"
      ],
      "defaultMessage": null
    },
    "60": {
      "n": 60,
      "kind": "travel",
      "words": [
        "slit"
      ],
      "defaultMessage": null
    },
    "17": {
      "n": 17,
      "kind": "travel",
      "words": [
        "crawl"
      ],
      "defaultMessage": null
    },
    "18": {
      "n": 18,
      "kind": "travel",
      "words": [
        "cobble"
      ],
      "defaultMessage": null
    },
    "31": {
      "n": 31,
      "kind": "travel",
      "words": [
        "pit"
      ],
      "defaultMessage": null
    },
    "51": {
      "n": 51,
      "kind": "travel",
      "words": [
        "debris"
      ],
      "defaultMessage": null
    },
    "20": {
      "n": 20,
      "kind": "travel",
      "words": [
        "surface"
      ],
      "defaultMessage": null
    },
    "21": {
      "n": 21,
      "kind": "travel",
      "words": [
        "null",
        "nowhere"
      ],
      "defaultMessage": null
    },
    "22": {
      "n": 22,
      "kind": "travel",
      "words": [
        "dark"
      ],
      "defaultMessage": null
    },
    "64": {
      "n": 64,
      "kind": "travel",
      "words": [
        "entrance"
      ],
      "defaultMessage": null
    },
    "23": {
      "n": 23,
      "kind": "travel",
      "words": [
        "passage",
        "tunnel"
      ],
      "defaultMessage": null
    },
    "24": {
      "n": 24,
      "kind": "travel",
      "words": [
        "low"
      ],
      "defaultMessage": null
    },
    "25": {
      "n": 25,
      "kind": "travel",
      "words": [
        "canyon"
      ],
      "defaultMessage": null
    },
    "34": {
      "n": 34,
      "kind": "travel",
      "words": [
        "steps"
      ],
      "defaultMessage": null
    },
    "33": {
      "n": 33,
      "kind": "travel",
      "words": [
        "crack"
      ],
      "defaultMessage": null
    },
    "36": {
      "n": 36,
      "kind": "travel",
      "words": [
        "left"
      ],
      "defaultMessage": null
    },
    "38": {
      "n": 38,
      "kind": "travel",
      "words": [
        "hall"
      ],
      "defaultMessage": null
    },
    "10": {
      "n": 10,
      "kind": "travel",
      "words": [
        "staircase"
      ],
      "defaultMessage": null
    },
    "35": {
      "n": 35,
      "kind": "travel",
      "words": [
        "dome"
      ],
      "defaultMessage": null
    },
    "55": {
      "n": 55,
      "kind": "travel",
      "words": [
        "y2"
      ],
      "defaultMessage": null
    },
    "39": {
      "n": 39,
      "kind": "travel",
      "words": [
        "jump"
      ],
      "defaultMessage": null
    },
    "41": {
      "n": 41,
      "kind": "travel",
      "words": [
        "over"
      ],
      "defaultMessage": null
    },
    "42": {
      "n": 42,
      "kind": "travel",
      "words": [
        "across"
      ],
      "defaultMessage": null
    },
    "69": {
      "n": 69,
      "kind": "travel",
      "words": [
        "cross"
      ],
      "defaultMessage": null
    },
    "37": {
      "n": 37,
      "kind": "travel",
      "words": [
        "right"
      ],
      "defaultMessage": null
    },
    "49": {
      "n": 49,
      "kind": "travel",
      "words": [
        "sw"
      ],
      "defaultMessage": null
    },
    "66": {
      "n": 66,
      "kind": "travel",
      "words": [
        "secret"
      ],
      "defaultMessage": null
    },
    "61": {
      "n": 61,
      "kind": "travel",
      "words": [
        "slab",
        "slabroom"
      ],
      "defaultMessage": null
    },
    "52": {
      "n": 52,
      "kind": "travel",
      "words": [
        "hole"
      ],
      "defaultMessage": null
    },
    "56": {
      "n": 56,
      "kind": "travel",
      "words": [
        "climb"
      ],
      "defaultMessage": null
    },
    "53": {
      "n": 53,
      "kind": "travel",
      "words": [
        "wall"
      ],
      "defaultMessage": null
    },
    "54": {
      "n": 54,
      "kind": "travel",
      "words": [
        "broken"
      ],
      "defaultMessage": null
    },
    "71": {
      "n": 71,
      "kind": "travel",
      "words": [
        "plover"
      ],
      "defaultMessage": null
    },
    "70": {
      "n": 70,
      "kind": "travel",
      "words": [
        "bedquilt"
      ],
      "defaultMessage": null
    },
    "58": {
      "n": 58,
      "kind": "travel",
      "words": [
        "floor"
      ],
      "defaultMessage": null
    },
    "59": {
      "n": 59,
      "kind": "travel",
      "words": [
        "room"
      ],
      "defaultMessage": null
    },
    "74": {
      "n": 74,
      "kind": "travel",
      "words": [
        "shell"
      ],
      "defaultMessage": null
    },
    "47": {
      "n": 47,
      "kind": "travel",
      "words": [
        "ne"
      ],
      "defaultMessage": null
    },
    "50": {
      "n": 50,
      "kind": "travel",
      "words": [
        "nw"
      ],
      "defaultMessage": null
    },
    "72": {
      "n": 72,
      "kind": "travel",
      "words": [
        "oriental"
      ],
      "defaultMessage": null
    },
    "75": {
      "n": 75,
      "kind": "travel",
      "words": [
        "reservoir"
      ],
      "defaultMessage": null
    },
    "48": {
      "n": 48,
      "kind": "travel",
      "words": [
        "se"
      ],
      "defaultMessage": null
    },
    "27": {
      "n": 27,
      "kind": "travel",
      "words": [
        "giant"
      ],
      "defaultMessage": null
    },
    "73": {
      "n": 73,
      "kind": "travel",
      "words": [
        "cavern"
      ],
      "defaultMessage": null
    },
    "77": {
      "n": 77,
      "kind": "travel",
      "words": [
        "fork"
      ],
      "defaultMessage": null
    },
    "28": {
      "n": 28,
      "kind": "travel",
      "words": [
        "view"
      ],
      "defaultMessage": null
    },
    "40": {
      "n": 40,
      "kind": "travel",
      "words": [
        "barren"
      ],
      "defaultMessage": null
    },
    "8": {
      "n": 8,
      "kind": "travel",
      "words": [
        "back",
        "return",
        "retreat"
      ],
      "defaultMessage": null
    },
    "26": {
      "n": 26,
      "kind": "travel",
      "words": [
        "awkward"
      ],
      "defaultMessage": null
    },
    "57": {
      "n": 57,
      "kind": "travel",
      "words": [
        "look",
        "examine",
        "touch",
        "describe"
      ],
      "defaultMessage": null
    },
    "67": {
      "n": 67,
      "kind": "travel",
      "words": [
        "cave"
      ],
      "defaultMessage": null
    },
    "76": {
      "n": 76,
      "kind": "travel",
      "words": [
        "main",
        "office"
      ],
      "defaultMessage": null
    },
    "1001": {
      "n": 1001,
      "kind": "noun",
      "words": [
        "keys",
        "key"
      ],
      "defaultMessage": null
    },
    "1002": {
      "n": 1002,
      "kind": "noun",
      "words": [
        "lamp",
        "headlamp",
        "lantern"
      ],
      "defaultMessage": null
    },
    "1003": {
      "n": 1003,
      "kind": "noun",
      "words": [
        "grate"
      ],
      "defaultMessage": null
    },
    "1004": {
      "n": 1004,
      "kind": "noun",
      "words": [
        "cage"
      ],
      "defaultMessage": null
    },
    "1005": {
      "n": 1005,
      "kind": "noun",
      "words": [
        "rod"
      ],
      "defaultMessage": null
    },
    "1006": {
      "n": 1006,
      "kind": "noun",
      "words": [
        "rod"
      ],
      "defaultMessage": null
    },
    "1007": {
      "n": 1007,
      "kind": "noun",
      "words": [
        "steps"
      ],
      "defaultMessage": null
    },
    "1008": {
      "n": 1008,
      "kind": "noun",
      "words": [
        "bird"
      ],
      "defaultMessage": null
    },
    "1009": {
      "n": 1009,
      "kind": "noun",
      "words": [
        "door"
      ],
      "defaultMessage": null
    },
    "1010": {
      "n": 1010,
      "kind": "noun",
      "words": [
        "pillow",
        "velvet"
      ],
      "defaultMessage": null
    },
    "1011": {
      "n": 1011,
      "kind": "noun",
      "words": [
        "snake"
      ],
      "defaultMessage": null
    },
    "1012": {
      "n": 1012,
      "kind": "noun",
      "words": [
        "fissure"
      ],
      "defaultMessage": null
    },
    "1013": {
      "n": 1013,
      "kind": "noun",
      "words": [
        "tablet"
      ],
      "defaultMessage": null
    },
    "1014": {
      "n": 1014,
      "kind": "noun",
      "words": [
        "clam"
      ],
      "defaultMessage": null
    },
    "1015": {
      "n": 1015,
      "kind": "noun",
      "words": [
        "oyster"
      ],
      "defaultMessage": null
    },
    "1016": {
      "n": 1016,
      "kind": "noun",
      "words": [
        "magazine",
        "issue",
        "spelunker",
        "\"spel"
      ],
      "defaultMessage": null
    },
    "1017": {
      "n": 1017,
      "kind": "noun",
      "words": [
        "dwarf",
        "dwarves"
      ],
      "defaultMessage": null
    },
    "1018": {
      "n": 1018,
      "kind": "noun",
      "words": [
        "knife",
        "knives"
      ],
      "defaultMessage": null
    },
    "1019": {
      "n": 1019,
      "kind": "noun",
      "words": [
        "food",
        "rations"
      ],
      "defaultMessage": null
    },
    "1020": {
      "n": 1020,
      "kind": "noun",
      "words": [
        "bottle",
        "jar"
      ],
      "defaultMessage": null
    },
    "1021": {
      "n": 1021,
      "kind": "noun",
      "words": [
        "water",
        "h2o"
      ],
      "defaultMessage": null
    },
    "1022": {
      "n": 1022,
      "kind": "noun",
      "words": [
        "oil"
      ],
      "defaultMessage": null
    },
    "1023": {
      "n": 1023,
      "kind": "noun",
      "words": [
        "mirror"
      ],
      "defaultMessage": null
    },
    "1024": {
      "n": 1024,
      "kind": "noun",
      "words": [
        "plant",
        "beanstalk"
      ],
      "defaultMessage": null
    },
    "1025": {
      "n": 1025,
      "kind": "noun",
      "words": [
        "plant"
      ],
      "defaultMessage": null
    },
    "1026": {
      "n": 1026,
      "kind": "noun",
      "words": [
        "stalactite"
      ],
      "defaultMessage": null
    },
    "1027": {
      "n": 1027,
      "kind": "noun",
      "words": [
        "shadow",
        "figure"
      ],
      "defaultMessage": null
    },
    "1028": {
      "n": 1028,
      "kind": "noun",
      "words": [
        "axe"
      ],
      "defaultMessage": null
    },
    "1029": {
      "n": 1029,
      "kind": "noun",
      "words": [
        "drawings"
      ],
      "defaultMessage": null
    },
    "1030": {
      "n": 1030,
      "kind": "noun",
      "words": [
        "pirate"
      ],
      "defaultMessage": null
    },
    "1031": {
      "n": 1031,
      "kind": "noun",
      "words": [
        "dragon"
      ],
      "defaultMessage": null
    },
    "1032": {
      "n": 1032,
      "kind": "noun",
      "words": [
        "chasm"
      ],
      "defaultMessage": null
    },
    "1033": {
      "n": 1033,
      "kind": "noun",
      "words": [
        "troll"
      ],
      "defaultMessage": null
    },
    "1034": {
      "n": 1034,
      "kind": "noun",
      "words": [
        "troll"
      ],
      "defaultMessage": null
    },
    "1035": {
      "n": 1035,
      "kind": "noun",
      "words": [
        "bear"
      ],
      "defaultMessage": null
    },
    "1036": {
      "n": 1036,
      "kind": "noun",
      "words": [
        "message"
      ],
      "defaultMessage": null
    },
    "1037": {
      "n": 1037,
      "kind": "noun",
      "words": [
        "volcano",
        "geyser"
      ],
      "defaultMessage": null
    },
    "1038": {
      "n": 1038,
      "kind": "noun",
      "words": [
        "machine",
        "vending"
      ],
      "defaultMessage": null
    },
    "1039": {
      "n": 1039,
      "kind": "noun",
      "words": [
        "batteries"
      ],
      "defaultMessage": null
    },
    "1040": {
      "n": 1040,
      "kind": "noun",
      "words": [
        "carpet",
        "moss"
      ],
      "defaultMessage": null
    },
    "1050": {
      "n": 1050,
      "kind": "noun",
      "words": [
        "gold",
        "nuggets"
      ],
      "defaultMessage": null
    },
    "1051": {
      "n": 1051,
      "kind": "noun",
      "words": [
        "diamonds"
      ],
      "defaultMessage": null
    },
    "1052": {
      "n": 1052,
      "kind": "noun",
      "words": [
        "silver",
        "bars"
      ],
      "defaultMessage": null
    },
    "1053": {
      "n": 1053,
      "kind": "noun",
      "words": [
        "jewelry"
      ],
      "defaultMessage": null
    },
    "1054": {
      "n": 1054,
      "kind": "noun",
      "words": [
        "coins"
      ],
      "defaultMessage": null
    },
    "1055": {
      "n": 1055,
      "kind": "noun",
      "words": [
        "chest",
        "box",
        "treasure"
      ],
      "defaultMessage": null
    },
    "1056": {
      "n": 1056,
      "kind": "noun",
      "words": [
        "eggs",
        "egg",
        "nest"
      ],
      "defaultMessage": null
    },
    "1057": {
      "n": 1057,
      "kind": "noun",
      "words": [
        "trident"
      ],
      "defaultMessage": null
    },
    "1058": {
      "n": 1058,
      "kind": "noun",
      "words": [
        "vase",
        "ming",
        "shards",
        "pottery"
      ],
      "defaultMessage": null
    },
    "1059": {
      "n": 1059,
      "kind": "noun",
      "words": [
        "emerald"
      ],
      "defaultMessage": null
    },
    "1060": {
      "n": 1060,
      "kind": "noun",
      "words": [
        "platinum",
        "pyramid"
      ],
      "defaultMessage": null
    },
    "1061": {
      "n": 1061,
      "kind": "noun",
      "words": [
        "pearl"
      ],
      "defaultMessage": null
    },
    "1062": {
      "n": 1062,
      "kind": "noun",
      "words": [
        "rug",
        "persian"
      ],
      "defaultMessage": null
    },
    "1063": {
      "n": 1063,
      "kind": "noun",
      "words": [
        "spices"
      ],
      "defaultMessage": null
    },
    "1064": {
      "n": 1064,
      "kind": "noun",
      "words": [
        "chain"
      ],
      "defaultMessage": null
    },
    "2001": {
      "n": 2001,
      "kind": "verb",
      "words": [
        "carry",
        "take",
        "keep",
        "catch",
        "steal",
        "capture",
        "get",
        "tote"
      ],
      "defaultMessage": 24
    },
    "2002": {
      "n": 2002,
      "kind": "verb",
      "words": [
        "drop",
        "release",
        "free",
        "discard",
        "dump"
      ],
      "defaultMessage": 29
    },
    "2003": {
      "n": 2003,
      "kind": "verb",
      "words": [
        "say",
        "chant",
        "sing",
        "utter",
        "mumble"
      ],
      "defaultMessage": null
    },
    "2004": {
      "n": 2004,
      "kind": "verb",
      "words": [
        "unlock",
        "open"
      ],
      "defaultMessage": 33
    },
    "2005": {
      "n": 2005,
      "kind": "verb",
      "words": [
        "nothing"
      ],
      "defaultMessage": null
    },
    "2006": {
      "n": 2006,
      "kind": "verb",
      "words": [
        "lock",
        "close"
      ],
      "defaultMessage": 33
    },
    "2007": {
      "n": 2007,
      "kind": "verb",
      "words": [
        "light",
        "on"
      ],
      "defaultMessage": 38
    },
    "2008": {
      "n": 2008,
      "kind": "verb",
      "words": [
        "extinguish",
        "off"
      ],
      "defaultMessage": 38
    },
    "2009": {
      "n": 2009,
      "kind": "verb",
      "words": [
        "wave",
        "shake",
        "swing"
      ],
      "defaultMessage": 42
    },
    "2010": {
      "n": 2010,
      "kind": "verb",
      "words": [
        "calm",
        "placate",
        "tame"
      ],
      "defaultMessage": 14
    },
    "2011": {
      "n": 2011,
      "kind": "verb",
      "words": [
        "walk",
        "run",
        "travel",
        "go",
        "proceed",
        "continue",
        "explore",
        "goto",
        "follow",
        "turn"
      ],
      "defaultMessage": 43
    },
    "2012": {
      "n": 2012,
      "kind": "verb",
      "words": [
        "attack",
        "kill",
        "fight",
        "hit",
        "strike"
      ],
      "defaultMessage": 110
    },
    "2013": {
      "n": 2013,
      "kind": "verb",
      "words": [
        "pour"
      ],
      "defaultMessage": 29
    },
    "2014": {
      "n": 2014,
      "kind": "verb",
      "words": [
        "eat",
        "devour"
      ],
      "defaultMessage": 110
    },
    "2015": {
      "n": 2015,
      "kind": "verb",
      "words": [
        "drink"
      ],
      "defaultMessage": 73
    },
    "2016": {
      "n": 2016,
      "kind": "verb",
      "words": [
        "rub"
      ],
      "defaultMessage": 75
    },
    "2017": {
      "n": 2017,
      "kind": "verb",
      "words": [
        "throw",
        "toss"
      ],
      "defaultMessage": 29
    },
    "2018": {
      "n": 2018,
      "kind": "verb",
      "words": [
        "quit"
      ],
      "defaultMessage": 13
    },
    "2019": {
      "n": 2019,
      "kind": "verb",
      "words": [
        "find",
        "where"
      ],
      "defaultMessage": 59
    },
    "2020": {
      "n": 2020,
      "kind": "verb",
      "words": [
        "inventory"
      ],
      "defaultMessage": 59
    },
    "2021": {
      "n": 2021,
      "kind": "verb",
      "words": [
        "feed"
      ],
      "defaultMessage": 174
    },
    "2022": {
      "n": 2022,
      "kind": "verb",
      "words": [
        "fill"
      ],
      "defaultMessage": 109
    },
    "2023": {
      "n": 2023,
      "kind": "verb",
      "words": [
        "blast",
        "detonate",
        "ignite",
        "blowup"
      ],
      "defaultMessage": 67
    },
    "2024": {
      "n": 2024,
      "kind": "verb",
      "words": [
        "score"
      ],
      "defaultMessage": 13
    },
    "2025": {
      "n": 2025,
      "kind": "verb",
      "words": [
        "fee",
        "fie",
        "foe",
        "foo",
        "fum"
      ],
      "defaultMessage": 147
    },
    "2026": {
      "n": 2026,
      "kind": "verb",
      "words": [
        "brief"
      ],
      "defaultMessage": 155
    },
    "2027": {
      "n": 2027,
      "kind": "verb",
      "words": [
        "read",
        "peruse"
      ],
      "defaultMessage": 195
    },
    "2028": {
      "n": 2028,
      "kind": "verb",
      "words": [
        "break",
        "shatter",
        "smash"
      ],
      "defaultMessage": 146
    },
    "2029": {
      "n": 2029,
      "kind": "verb",
      "words": [
        "wake",
        "disturb"
      ],
      "defaultMessage": 110
    },
    "2030": {
      "n": 2030,
      "kind": "verb",
      "words": [
        "suspend",
        "pause",
        "save"
      ],
      "defaultMessage": 13
    },
    "2031": {
      "n": 2031,
      "kind": "verb",
      "words": [
        "hours"
      ],
      "defaultMessage": 13
    },
    "3001": {
      "n": 3001,
      "kind": "snappy_comeback",
      "words": [
        "fee"
      ],
      "defaultMessage": null
    },
    "3002": {
      "n": 3002,
      "kind": "snappy_comeback",
      "words": [
        "fie"
      ],
      "defaultMessage": null
    },
    "3003": {
      "n": 3003,
      "kind": "snappy_comeback",
      "words": [
        "foe"
      ],
      "defaultMessage": null
    },
    "3004": {
      "n": 3004,
      "kind": "snappy_comeback",
      "words": [
        "foo"
      ],
      "defaultMessage": null
    },
    "3005": {
      "n": 3005,
      "kind": "snappy_comeback",
      "words": [
        "fum"
      ],
      "defaultMessage": null
    },
    "3050": {
      "n": 3050,
      "kind": "snappy_comeback",
      "words": [
        "sesame",
        "opensesame",
        "abra",
        "abracadabra",
        "shazam",
        "hocus",
        "pocus"
      ],
      "defaultMessage": null
    },
    "3051": {
      "n": 3051,
      "kind": "snappy_comeback",
      "words": [
        "help",
        "?"
      ],
      "defaultMessage": null
    },
    "3064": {
      "n": 3064,
      "kind": "snappy_comeback",
      "words": [
        "tree",
        "trees"
      ],
      "defaultMessage": null
    },
    "3066": {
      "n": 3066,
      "kind": "snappy_comeback",
      "words": [
        "dig",
        "excavate"
      ],
      "defaultMessage": null
    },
    "3068": {
      "n": 3068,
      "kind": "snappy_comeback",
      "words": [
        "lost"
      ],
      "defaultMessage": null
    },
    "3069": {
      "n": 3069,
      "kind": "snappy_comeback",
      "words": [
        "mist"
      ],
      "defaultMessage": null
    },
    "3079": {
      "n": 3079,
      "kind": "snappy_comeback",
      "words": [
        "fuck"
      ],
      "defaultMessage": null
    },
    "3139": {
      "n": 3139,
      "kind": "snappy_comeback",
      "words": [
        "stop"
      ],
      "defaultMessage": null
    },
    "3142": {
      "n": 3142,
      "kind": "snappy_comeback",
      "words": [
        "info",
        "information"
      ],
      "defaultMessage": null
    },
    "3147": {
      "n": 3147,
      "kind": "snappy_comeback",
      "words": [
        "swim"
      ],
      "defaultMessage": null
    }
  },
  "messages": {
    "0": "",
    "1": "SOMEWHERE NEARBY IS COLOSSAL CAVE, WHERE OTHERS HAVE FOUND FORTUNES IN\nTREASURE AND GOLD, THOUGH IT IS RUMORED THAT SOME WHO ENTER ARE NEVER\nSEEN AGAIN.  MAGIC IS SAID TO WORK IN THE CAVE.  I WILL BE YOUR EYES\nAND HANDS.  DIRECT ME WITH COMMANDS OF 1 OR 2 WORDS.  I SHOULD WARN\nYOU THAT I LOOK AT ONLY THE FIRST FIVE LETTERS OF EACH WORD, SO YOU'LL\nHAVE TO ENTER \"NORTHEAST\" AS \"NE\" TO DISTINGUISH IT FROM \"NORTH\".\n(SHOULD YOU GET STUCK, TYPE \"HELP\" FOR SOME GENERAL HINTS.  FOR INFOR-\nMATION ON HOW TO END YOUR ADVENTURE, ETC., TYPE \"INFO\".)\n                              - - -\nTHIS PROGRAM WAS ORIGINALLY DEVELOPED BY WILLIE CROWTHER.  MOST OF THE\nFEATURES OF THE CURRENT PROGRAM WERE ADDED BY DON WOODS (DON @ SU-AI).\nCONTACT DON IF YOU HAVE ANY QUESTIONS, COMMENTS, ETC.",
    "2": "A LITTLE DWARF WITH A BIG KNIFE BLOCKS YOUR WAY.",
    "3": "A LITTLE DWARF JUST WALKED AROUND A CORNER, SAW YOU, THREW A LITTLE\nAXE AT YOU WHICH MISSED, CURSED, AND RAN AWAY.",
    "4": "THERE IS A THREATENING LITTLE DWARF IN THE ROOM WITH YOU!",
    "5": "ONE SHARP NASTY KNIFE IS THROWN AT YOU!",
    "6": "NONE OF THEM HIT YOU!",
    "7": "ONE OF THEM GETS YOU!",
    "8": "A HOLLOW VOICE SAYS \"PLUGH\".",
    "9": "THERE IS NO WAY TO GO THAT DIRECTION.",
    "10": "I AM UNSURE HOW YOU ARE FACING.  USE COMPASS POINTS OR NEARBY OBJECTS.",
    "11": "I DON'T KNOW IN FROM OUT HERE.  USE COMPASS POINTS OR NAME SOMETHING\nIN THE GENERAL DIRECTION YOU WANT TO GO.",
    "12": "I DON'T KNOW HOW TO APPLY THAT WORD HERE.",
    "13": "I DON'T UNDERSTAND THAT!",
    "14": "I'M GAME.  WOULD YOU CARE TO EXPLAIN HOW?",
    "15": "SORRY, BUT I AM NOT ALLOWED TO GIVE MORE DETAIL.  I WILL REPEAT THE\nLONG DESCRIPTION OF YOUR LOCATION.",
    "16": "IT IS NOW PITCH DARK.  IF YOU PROCEED YOU WILL LIKELY FALL INTO A PIT.",
    "17": "IF YOU PREFER, SIMPLY TYPE W RATHER THAN WEST.",
    "18": "ARE YOU TRYING TO CATCH THE BIRD?",
    "19": "THE BIRD IS FRIGHTENED RIGHT NOW AND YOU CANNOT CATCH IT NO MATTER\nWHAT YOU TRY.  PERHAPS YOU MIGHT TRY LATER.",
    "20": "ARE YOU TRYING TO SOMEHOW DEAL WITH THE SNAKE?",
    "21": "YOU CAN'T KILL THE SNAKE, OR DRIVE IT AWAY, OR AVOID IT, OR ANYTHING\nLIKE THAT.  THERE IS A WAY TO GET BY, BUT YOU DON'T HAVE THE NECESSARY\nRESOURCES RIGHT NOW.",
    "22": "DO YOU REALLY WANT TO QUIT NOW?",
    "23": "YOU FELL INTO A PIT AND BROKE EVERY BONE IN YOUR BODY!",
    "24": "YOU ARE ALREADY CARRYING IT!",
    "25": "YOU CAN'T BE SERIOUS!",
    "26": "THE BIRD WAS UNAFRAID WHEN YOU ENTERED, BUT AS YOU APPROACH IT BECOMES\nDISTURBED AND YOU CANNOT CATCH IT.",
    "27": "YOU CAN CATCH THE BIRD, BUT YOU CANNOT CARRY IT.",
    "28": "THERE IS NOTHING HERE WITH A LOCK!",
    "29": "YOU AREN'T CARRYING IT!",
    "30": "THE LITTLE BIRD ATTACKS THE GREEN SNAKE, AND IN AN ASTOUNDING FLURRY\nDRIVES THE SNAKE AWAY.",
    "31": "YOU HAVE NO KEYS!",
    "32": "IT HAS NO LOCK.",
    "33": "I DON'T KNOW HOW TO LOCK OR UNLOCK SUCH A THING.",
    "34": "IT WAS ALREADY LOCKED.",
    "35": "THE GRATE IS NOW LOCKED.",
    "36": "THE GRATE IS NOW UNLOCKED.",
    "37": "IT WAS ALREADY UNLOCKED.",
    "38": "YOU HAVE NO SOURCE OF LIGHT.",
    "39": "YOUR LAMP IS NOW ON.",
    "40": "YOUR LAMP IS NOW OFF.",
    "41": "THERE IS NO WAY TO GET PAST THE BEAR TO UNLOCK THE CHAIN, WHICH IS\nPROBABLY JUST AS WELL.",
    "42": "NOTHING HAPPENS.",
    "43": "WHERE?",
    "44": "THERE IS NOTHING HERE TO ATTACK.",
    "45": "THE LITTLE BIRD IS NOW DEAD.  ITS BODY DISAPPEARS.",
    "46": "ATTACKING THE SNAKE BOTH DOESN'T WORK AND IS VERY DANGEROUS.",
    "47": "YOU KILLED A LITTLE DWARF.",
    "48": "YOU ATTACK A LITTLE DWARF, BUT HE DODGES OUT OF THE WAY.",
    "49": "WITH WHAT?  YOUR BARE HANDS?",
    "50": "GOOD TRY, BUT THAT IS AN OLD WORN-OUT MAGIC WORD.",
    "51": "I KNOW OF PLACES, ACTIONS, AND THINGS.  MOST OF MY VOCABULARY\nDESCRIBES PLACES AND IS USED TO MOVE YOU THERE.  TO MOVE, TRY WORDS\nLIKE FOREST, BUILDING, DOWNSTREAM, ENTER, EAST, WEST, NORTH, SOUTH,\nUP, OR DOWN.  I KNOW ABOUT A FEW SPECIAL OBJECTS, LIKE A BLACK ROD\nHIDDEN IN THE CAVE.  THESE OBJECTS CAN BE MANIPULATED USING SOME OF\nTHE ACTION WORDS THAT I KNOW.  USUALLY YOU WILL NEED TO GIVE BOTH THE\nOBJECT AND ACTION WORDS (IN EITHER ORDER), BUT SOMETIMES I CAN INFER\nTHE OBJECT FROM THE VERB ALONE.  SOME OBJECTS ALSO IMPLY VERBS; IN\nPARTICULAR, \"INVENTORY\" IMPLIES \"TAKE INVENTORY\", WHICH CAUSES ME TO\nGIVE YOU A LIST OF WHAT YOU'RE CARRYING.  THE OBJECTS HAVE SIDE\nEFFECTS; FOR INSTANCE, THE ROD SCARES THE BIRD.  USUALLY PEOPLE HAVING\nTROUBLE MOVING JUST NEED TO TRY A FEW MORE WORDS.  USUALLY PEOPLE\nTRYING UNSUCCESSFULLY TO MANIPULATE AN OBJECT ARE ATTEMPTING SOMETHING\nBEYOND THEIR (OR MY!) CAPABILITIES AND SHOULD TRY A COMPLETELY\nDIFFERENT TACK.  TO SPEED THE GAME YOU CAN SOMETIMES MOVE LONG\nDISTANCES WITH A SINGLE WORD.  FOR EXAMPLE, \"BUILDING\" USUALLY GETS\nYOU TO THE BUILDING FROM ANYWHERE ABOVE GROUND EXCEPT WHEN LOST IN THE\nFOREST.  ALSO, NOTE THAT CAVE PASSAGES TURN A LOT, AND THAT LEAVING A\nROOM TO THE NORTH DOES NOT GUARANTEE ENTERING THE NEXT FROM THE SOUTH.\nGOOD LUCK!",
    "52": "IT MISSES!",
    "53": "IT GETS YOU!",
    "54": "OK",
    "55": "YOU CAN'T UNLOCK THE KEYS.",
    "56": "YOU HAVE CRAWLED AROUND IN SOME LITTLE HOLES AND WOUND UP BACK IN THE\nMAIN PASSAGE.",
    "57": "I DON'T KNOW WHERE THE CAVE IS, BUT HEREABOUTS NO STREAM CAN RUN ON\nTHE SURFACE FOR LONG.  I WOULD TRY THE STREAM.",
    "58": "I NEED MORE DETAILED INSTRUCTIONS TO DO THAT.",
    "59": "I CAN ONLY TELL YOU WHAT YOU SEE AS YOU MOVE ABOUT AND MANIPULATE\nTHINGS.  I CANNOT TELL YOU WHERE REMOTE THINGS ARE.",
    "60": "I DON'T KNOW THAT WORD.",
    "61": "WHAT?",
    "62": "ARE YOU TRYING TO GET INTO THE CAVE?",
    "63": "THE GRATE IS VERY SOLID AND HAS A HARDENED STEEL LOCK.  YOU CANNOT\nENTER WITHOUT A KEY, AND THERE ARE NO KEYS NEARBY.  I WOULD RECOMMEND\nLOOKING ELSEWHERE FOR THE KEYS.",
    "64": "THE TREES OF THE FOREST ARE LARGE HARDWOOD OAK AND MAPLE, WITH AN\nOCCASIONAL GROVE OF PINE OR SPRUCE.  THERE IS QUITE A BIT OF UNDER-\nGROWTH, LARGELY BIRCH AND ASH SAPLINGS PLUS NONDESCRIPT BUSHES OF\nVARIOUS SORTS.  THIS TIME OF YEAR VISIBILITY IS QUITE RESTRICTED BY\nALL THE LEAVES, BUT TRAVEL IS QUITE EASY IF YOU DETOUR AROUND THE\nSPRUCE AND BERRY BUSHES.",
    "65": "WELCOME TO ADVENTURE!!  WOULD YOU LIKE INSTRUCTIONS?",
    "66": "DDIGGING WITHOUT A SHOVEL IS QUITE IMPRACTICAL.  EVEN WITH A SHOVEL\nPROGRESS IS UNLIKELY.",
    "67": "BLASTING REQUIRES DYNAMITE.",
    "68": "I'M AS CONFUSED AS YOU ARE.",
    "69": "MIST IS A WHITE VAPOR, USUALLY WATER, SEEN FROM TIME TO TIME IN\nCAVERNS.  IT CAN BE FOUND ANYWHERE BUT IS FREQUENTLY A SIGN OF A DEEP\nPIT LEADING DOWN TO WATER.",
    "70": "YOUR FEET ARE NOW WET.",
    "71": "I THINK I JUST LOST MY APPETITE.",
    "72": "THANK YOU, IT WAS DELICIOUS!",
    "73": "YOU HAVE TAKEN A DRINK FROM THE STREAM.  THE WATER TASTES STRONGLY OF\nMINERALS, BUT IS NOT UNPLEASANT.  IT IS EXTREMELY COLD.",
    "74": "THE BOTTLE OF WATER IS NOW EMPTY.",
    "75": "RUBBING THE ELECTRIC LAMP IS NOT PARTICULARLY REWARDING.  ANYWAY,\nNOTHING EXCITING HAPPENS.",
    "76": "PECULIAR.  NOTHING UNEXPECTED HAPPENS.",
    "77": "YOUR BOTTLE IS EMPTY AND THE GROUND IS WET.",
    "78": "YOU CAN'T POUR THAT.",
    "79": "WATCH IT!",
    "80": "WHICH WAY?",
    "81": "OH DEAR, YOU SEEM TO HAVE GOTTEN YOURSELF KILLED.  I MIGHT BE ABLE TO\nHELP YOU OUT, BUT I'VE NEVER REALLY DONE THIS BEFORE.  DO YOU WANT ME\nTO TRY TO REINCARNATE YOU?",
    "82": "ALL RIGHT.  BUT DON'T BLAME ME IF SOMETHING GOES WR......\n                    --- POOF!! ---\nYOU ARE ENGULFED IN A CLOUD OF ORANGE SMOKE.  COUGHING AND GASPING,\nYOU EMERGE FROM THE SMOKE AND FIND....",
    "83": "YOU CLUMSY OAF, YOU'VE DONE IT AGAIN!  I DON'T KNOW HOW LONG I CAN\nKEEP THIS UP.  DO YOU WANT ME TO TRY REINCARNATING YOU AGAIN?",
    "84": "OKAY, NOW WHERE DID I PUT MY ORANGE SMOKE?....  >POOF!<\nEVERYTHING DISAPPEARS IN A DENSE CLOUD OF ORANGE SMOKE.",
    "85": "NOW YOU'VE REALLY DONE IT!  I'M OUT OF ORANGE SMOKE!  YOU DON'T EXPECT\nME TO DO A DECENT REINCARNATION WITHOUT ANY ORANGE SMOKE, DO YOU?",
    "86": "OKAY, IF YOU'RE SO SMART, DO IT YOURSELF!  I'M LEAVING!",
    "90": ">>> MESSAGES 81 THRU 90 ARE RESERVED FOR \"OBITUARIES\". <<<",
    "91": "SORRY, BUT I NO LONGER SEEM TO REMEMBER HOW IT WAS YOU GOT HERE.",
    "92": "YOU CAN'T CARRY ANYTHING MORE.  YOU'LL HAVE TO DROP SOMETHING FIRST.",
    "93": "YOU CAN'T GO THROUGH A LOCKED STEEL GRATE!",
    "94": "I BELIEVE WHAT YOU WANT IS RIGHT HERE WITH YOU.",
    "95": "YOU DON'T FIT THROUGH A TWO-INCH SLIT!",
    "96": "I RESPECTFULLY SUGGEST YOU GO ACROSS THE BRIDGE INSTEAD OF JUMPING.",
    "97": "THERE IS NO WAY ACROSS THE FISSURE.",
    "98": "YOU'RE NOT CARRYING ANYTHING.",
    "99": "YOU ARE CURRENTLY HOLDING THE FOLLOWING:",
    "100": "IT'S NOT HUNGRY (IT'S MERELY PININ' FOR THE FJORDS).  BESIDES, YOU\nHAVE NO BIRD SEED.",
    "101": "THE SNAKE HAS NOW DEVOURED YOUR BIRD.",
    "102": "THERE'S NOTHING HERE IT WANTS TO EAT (EXCEPT PERHAPS YOU).",
    "103": "YOU FOOL, DWARVES EAT ONLY COAL!  NOW YOU'VE MADE HIM *REALLY* MAD!!",
    "104": "YOU HAVE NOTHING IN WHICH TO CARRY IT.",
    "105": "YOUR BOTTLE IS ALREADY FULL.",
    "106": "THERE IS NOTHING HERE WITH WHICH TO FILL THE BOTTLE.",
    "107": "YOUR BOTTLE IS NOW FULL OF WATER.",
    "108": "YOUR BOTTLE IS NOW FULL OF OIL.",
    "109": "YOU CAN'T FILL THAT.",
    "110": "DON'T BE RIDICULOUS!",
    "111": "THE DOOR IS EXTREMELY RUSTY AND REFUSES TO OPEN.",
    "112": "THE PLANT INDIGNANTLY SHAKES THE OIL OFF ITS LEAVES AND ASKS, \"WATER?\"",
    "113": "THE HINGES ARE QUITE THOROUGHLY RUSTED NOW AND WON'T BUDGE.",
    "114": "THE OIL HAS FREED UP THE HINGES SO THAT THE DOOR WILL NOW MOVE,\nALTHOUGH IT REQUIRES SOME EFFORT.",
    "115": "THE PLANT HAS EXCEPTIONALLY DEEP ROOTS AND CANNOT BE PULLED FREE.",
    "116": "THE DWARVES' KNIVES VANISH AS THEY STRIKE THE WALLS OF THE CAVE.",
    "117": "SOMETHING YOU'RE CARRYING WON'T FIT THROUGH THE TUNNEL WITH YOU.\nYOU'D BEST TAKE INVENTORY AND DROP SOMETHING.",
    "118": "YOU CAN'T FIT THIS FIVE-FOOT CLAM THROUGH THAT LITTLE PASSAGE!",
    "119": "YOU CAN'T FIT THIS FIVE-FOOT OYSTER THROUGH THAT LITTLE PASSAGE!",
    "120": "I ADVISE YOU TO PUT DOWN THE CLAM BEFORE OPENING IT.  >STRAIN!<",
    "121": "I ADVISE YOU TO PUT DOWN THE OYSTER BEFORE OPENING IT.  >WRENCH!<",
    "122": "YOU DON'T HAVE ANYTHING STRONG ENOUGH TO OPEN THE CLAM.",
    "123": "YOU DON'T HAVE ANYTHING STRONG ENOUGH TO OPEN THE OYSTER.",
    "124": "A GLISTENING PEARL FALLS OUT OF THE CLAM AND ROLLS AWAY.  GOODNESS,\nTHIS MUST REALLY BE AN OYSTER.  (I NEVER WAS VERY GOOD AT IDENTIFYING\nBIVALVES.)  WHATEVER IT IS, IT HAS NOW SNAPPED SHUT AGAIN.",
    "125": "THE OYSTER CREAKS OPEN, REVEALING NOTHING BUT OYSTER INSIDE.  IT\nPROMPTLY SNAPS SHUT AGAIN.",
    "126": "YOU HAVE CRAWLED AROUND IN SOME LITTLE HOLES AND FOUND YOUR WAY\nBLOCKED BY A RECENT CAVE-IN.  YOU ARE NOW BACK IN THE MAIN PASSAGE.",
    "127": "THERE ARE FAINT RUSTLING NOISES FROM THE DARKNESS BEHIND YOU.",
    "128": "OUT FROM THE SHADOWS BEHIND YOU POUNCES A BEARDED PIRATE!  \"HAR, HAR,\"\nHE CHORTLES, \"I'LL JUST TAKE ALL THIS BOOTY AND HIDE IT AWAY WITH ME\nCHEST DEEP IN THE MAZE!\"  HE SNATCHES YOUR TREASURE AND VANISHES INTO\nTHE GLOOM.",
    "129": "A SEPULCHRAL VOICE REVERBERATING THROUGH THE CAVE, SAYS, \"CAVE CLOSING\nSOON.  ALL ADVENTURERS EXIT IMMEDIATELY THROUGH MAIN OFFICE.\"",
    "130": "A MYSTERIOUS RECORDED VOICE GROANS INTO LIFE AND ANNOUNCES:\n   \"THIS EXIT IS CLOSED.  PLEASE LEAVE VIA MAIN OFFICE.\"",
    "131": "IT LOOKS AS THOUGH YOU'RE DEAD.  WELL, SEEING AS HOW IT'S SO CLOSE TO\nCLOSING TIME ANYWAY, I THINK WE'LL JUST CALL IT A DAY.",
    "132": "THE SEPULCHRAL VOICE ENTONES, \"THE CAVE IS NOW CLOSED.\"  AS THE ECHOES\nFADE, THERE IS A BLINDING FLASH OF LIGHT (AND A SMALL PUFF OF ORANGE\nSMOKE). . . .    AS YOUR EYES REFOCUS, YOU LOOK AROUND AND FIND...",
    "133": "THERE IS A LOUD EXPLOSION, AND A TWENTY-FOOT HOLE APPEARS IN THE FAR\nWALL, BURYING THE DWARVES IN THE RUBBLE.  YOU MARCH THROUGH THE HOLE\nAND FIND YOURSELF IN THE MAIN OFFICE, WHERE A CHEERING BAND OF\nFRIENDLY ELVES CARRY THE CONQUERING ADVENTURER OFF INTO THE SUNSET.",
    "134": "THERE IS A LOUD EXPLOSION, AND A TWENTY-FOOT HOLE APPEARS IN THE FAR\nWALL, BURYING THE SNAKES IN THE RUBBLE.  A RIVER OF MOLTEN LAVA POURS\nIN THROUGH THE HOLE, DESTROYING EVERYTHING IN ITS PATH, INCLUDING YOU!",
    "135": "THERE IS A LOUD EXPLOSION, AND YOU ARE SUDDENLY SPLASHED ACROSS THE\nWALLS OF THE ROOM.",
    "136": "THE RESULTING RUCKUS HAS AWAKENED THE DWARVES.  THERE ARE NOW SEVERAL\nTHREATENING LITTLE DWARVES IN THE ROOM WITH YOU!  MOST OF THEM THROW\nKNIVES AT YOU!  ALL OF THEM GET YOU!",
    "137": "OH, LEAVE THE POOR UNHAPPY BIRD ALONE.",
    "138": "I DARESAY WHATEVER YOU WANT IS AROUND HERE SOMEWHERE.",
    "139": "I DON'T KNOW THE WORD \"STOP\".  USE \"QUIT\" IF YOU WANT TO GIVE UP.",
    "140": "YOU CAN'T GET THERE FROM HERE.",
    "141": "YOU ARE BEING FOLLOWED BY A VERY LARGE, TAME BEAR.",
    "142": "IF YOU WANT TO END YOUR ADVENTURE EARLY, SAY \"QUIT\".  TO SUSPEND YOUR\nADVENTURE SUCH THAT YOU CAN CONTINUE LATER, SAY \"SUSPEND\" (OR \"PAUSE\"\nOR \"SAVE\").  TO SEE WHAT HOURS THE CAVE IS NORMALLY OPEN, SAY \"HOURS\".\nTO SEE HOW WELL YOU'RE DOING, SAY \"SCORE\".  TO GET FULL CREDIT FOR A\nTREASURE, YOU MUST HAVE LEFT IT SAFELY IN THE BUILDING, THOUGH YOU GET\nPARTIAL CREDIT JUST FOR LOCATING IT.  YOU LOSE POINTS FOR GETTING\nKILLED, OR FOR QUITTING, THOUGH THE FORMER COSTS YOU MORE.  THERE ARE\nALSO POINTS BASED ON HOW MUCH (IF ANY) OF THE CAVE YOU'VE MANAGED TO\nEXPLORE; IN PARTICULAR, THERE IS A LARGE BONUS JUST FOR GETTING IN (TO\nDISTINGUISH THE BEGINNERS FROM THE REST OF THE PACK), AND THERE ARE\nOTHER WAYS TO DETERMINE WHETHER YOU'VE BEEN THROUGH SOME OF THE MORE\nHARROWING SECTIONS.  IF YOU THINK YOU'VE FOUND ALL THE TREASURES, JUST\nKEEP EXPLORING FOR A WHILE.  IF NOTHING INTERESTING HAPPENS, YOU\nHAVEN'T FOUND THEM ALL YET.  IF SOMETHING INTERESTING *DOES* HAPPEN,\nIT MEANS YOU'RE GETTING A BONUS AND HAVE AN OPPORTUNITY TO GARNER MANY\nMORE POINTS IN THE MASTER'S SECTION.  I MAY OCCASIONALLY OFFER HINTS\nIF YOU SEEM TO BE HAVING TROUBLE.  IF I DO, I'LL WARN YOU IN ADVANCE\nHOW MUCH IT WILL AFFECT YOUR SCORE TO ACCEPT THE HINTS.  FINALLY, TO\nSAVE PAPER, YOU MAY SPECIFY \"BRIEF\", WHICH TELLS ME NEVER TO REPEAT\nTHE FULL DESCRIPTION OF A PLACE UNLESS YOU EXPLICITLY ASK ME TO.",
    "143": "DO YOU INDEED WISH TO QUIT NOW?",
    "144": "THERE IS NOTHING HERE WITH WHICH TO FILL THE VASE.",
    "145": "THE SUDDEN CHANGE IN TEMPERATURE HAS DELICATELY SHATTERED THE VASE.",
    "146": "IT IS BEYOND YOUR POWER TO DO THAT.",
    "147": "I DON'T KNOW HOW.",
    "148": "IT IS TOO FAR UP FOR YOU TO REACH.",
    "149": "YOU KILLED A LITTLE DWARF.  THE BODY VANISHES IN A CLOUD OF GREASY\nBLACK SMOKE.",
    "150": "THE SHELL IS VERY STRONG AND IS IMPERVIOUS TO ATTACK.",
    "151": "WHAT'S THE MATTER, CAN'T YOU READ?  NOW YOU'D BEST START OVER.",
    "152": "THE AXE BOUNCES HARMLESSLY OFF THE DRAGON'S THICK SCALES.",
    "153": "THE DRAGON LOOKS RATHER NASTY.  YOU'D BEST NOT TRY TO GET BY.",
    "154": "THE LITTLE BIRD ATTACKS THE GREEN DRAGON, AND IN AN ASTOUNDING FLURRY\nGETS BURNT TO A CINDER.  THE ASHES BLOW AWAY.",
    "155": "ON WHAT?",
    "156": "OKAY, FROM NOW ON I'LL ONLY DESCRIBE A PLACE IN FULL THE FIRST TIME\nYOU COME TO IT.  TO GET THE FULL DESCRIPTION, SAY \"LOOK\".",
    "157": "TROLLS ARE CLOSE RELATIVES WITH THE ROCKS AND HAVE SKIN AS TOUGH AS\nTHAT OF A RHINOCEROS.  THE TROLL FENDS OFF YOUR BLOWS EFFORTLESSLY.",
    "158": "THE TROLL DEFTLY CATCHES THE AXE, EXAMINES IT CAREFULLY, AND TOSSES IT\nBACK, DECLARING, \"GOOD WORKMANSHIP, BUT IT'S NOT VALUABLE ENOUGH.\"",
    "159": "THE TROLL CATCHES YOUR TREASURE AND SCURRIES AWAY OUT OF SIGHT.",
    "160": "THE TROLL REFUSES TO LET YOU CROSS.",
    "161": "THERE IS NO LONGER ANY WAY ACROSS THE CHASM.",
    "162": "JUST AS YOU REACH THE OTHER SIDE, THE BRIDGE BUCKLES BENEATH THE\nWEIGHT OF THE BEAR, WHICH WAS STILL FOLLOWING YOU AROUND.  YOU\nSCRABBLE DESPERATELY FOR SUPPORT, BUT AS THE BRIDGE COLLAPSES YOU\nSTUMBLE BACK AND FALL INTO THE CHASM.",
    "163": "THE BEAR LUMBERS TOWARD THE TROLL, WHO LETS OUT A STARTLED SHRIEK AND\nSCURRIES AWAY.  THE BEAR SOON GIVES UP THE PURSUIT AND WANDERS BACK.",
    "164": "THE AXE MISSES AND LANDS NEAR THE BEAR WHERE YOU CAN'T GET AT IT.",
    "165": "WITH WHAT?  YOUR BARE HANDS?  AGAINST *HIS* BEAR HANDS??",
    "166": "THE BEAR IS CONFUSED; HE ONLY WANTS TO BE YOUR FRIEND.",
    "167": "FOR CRYING OUT LOUD, THE POOR THING IS ALREADY DEAD!",
    "168": "THE BEAR EAGERLY WOLFS DOWN YOUR FOOD, AFTER WHICH HE SEEMS TO CALM\nDOWN CONSIDERABLY AND EVEN BECOMES RATHER FRIENDLY.",
    "169": "THE BEAR IS STILL CHAINED TO THE WALL.",
    "170": "THE CHAIN IS STILL LOCKED.",
    "171": "THE CHAIN IS NOW UNLOCKED.",
    "172": "THE CHAIN IS NOW LOCKED.",
    "173": "THERE IS NOTHING HERE TO WHICH THE CHAIN CAN BE LOCKED.",
    "174": "THERE IS NOTHING HERE TO EAT.",
    "175": "DO YOU WANT THE HINT?",
    "176": "DO YOU NEED HELP GETTING OUT OF THE MAZE?",
    "177": "YOU CAN MAKE THE PASSAGES LOOK LESS ALIKE BY DROPPING THINGS.",
    "178": "ARE YOU TRYING TO EXPLORE BEYOND THE PLOVER ROOM?",
    "179": "THERE IS A WAY TO EXPLORE THAT REGION WITHOUT HAVING TO WORRY ABOUT\nFALLING INTO A PIT.  NONE OF THE OBJECTS AVAILABLE IS IMMEDIATELY\nUSEFUL IN DISCOVERING THE SECRET.",
    "180": "DO YOU NEED HELP GETTING OUT OF HERE?",
    "181": "DON'T GO WEST.",
    "182": "GLUTTONY IS NOT ONE OF THE TROLL'S VICES.  AVARICE, HOWEVER, IS.",
    "183": "YOUR LAMP IS GETTING DIM.  YOU'D BEST START WRAPPING THIS UP, UNLESS\nYOU CAN FIND SOME FRESH BATTERIES.  I SEEM TO RECALL THERE'S A VENDING\nMACHINE IN THE MAZE.  BRING SOME COINS WITH YOU.",
    "184": "YOUR LAMP HAS RUN OUT OF POWER.",
    "185": "THERE'S NOT MUCH POINT IN WANDERING AROUND OUT HERE, AND YOU CAN'T\nEXPLORE THE CAVE WITHOUT A LAMP.  SO LET'S JUST CALL IT A DAY.",
    "186": "THERE ARE FAINT RUSTLING NOISES FROM THE DARKNESS BEHIND YOU.  AS YOU\nTURN TOWARD THEM, THE BEAM OF YOUR LAMP FALLS ACROSS A BEARDED PIRATE.\nHE IS CARRYING A LARGE CHEST.  \"SHIVER ME TIMBERS!\" HE CRIES, \"I'VE\nBEEN SPOTTED!  I'D BEST HIE MESELF OFF TO THE MAZE TO HIDE ME CHEST!\"\nWITH THAT, HE VANISHES INTO THE GLOOM.",
    "187": "YOUR LAMP IS GETTING DIM.  YOU'D BEST GO BACK FOR THOSE BATTERIES.",
    "188": "YOUR LAMP IS GETTING DIM.  I'M TAKING THE LIBERTY OF REPLACING THE\nBATTERIES.",
    "189": "YOUR LAMP IS GETTING DIM, AND YOU'RE OUT OF SPARE BATTERIES.  YOU'D\nBEST START WRAPPING THIS UP.",
    "190": "I'M AFRAID THE MAGAZINE IS WRITTEN IN DWARVISH.",
    "191": "\"THIS IS NOT THE MAZE WHERE THE PIRATE LEAVES HIS TREASURE CHEST.\"",
    "192": "HMMM, THIS LOOKS LIKE A CLUE, WHICH MEANS IT'LL COST YOU 10 POINTS TO\nREAD IT.  SHOULD I GO AHEAD AND READ IT ANYWAY?",
    "193": "IT SAYS, \"THERE IS SOMETHING STRANGE ABOUT THIS PLACE, SUCH THAT ONE\nOF THE WORDS I'VE ALWAYS KNOWN NOW HAS A NEW EFFECT.\"",
    "194": "IT SAYS THE SAME THING IT DID BEFORE.",
    "195": "I'M AFRAID I DON'T UNDERSTAND.",
    "196": "\"CONGRATULATIONS ON BRINGING LIGHT INTO THE DARK-ROOM!\"",
    "197": "YOU STRIKE THE MIRROR A RESOUNDING BLOW, WHEREUPON IT SHATTERS INTO A\nMYRIAD TINY FRAGMENTS.",
    "198": "YOU HAVE TAKEN THE VASE AND HURLED IT DELICATELY TO THE GROUND.",
    "199": "YOU PROD THE NEAREST DWARF, WHO WAKES UP GRUMPILY, TAKES ONE LOOK AT\nYOU, CURSES, AND GRABS FOR HIS AXE.",
    "200": "IS THIS ACCEPTABLE?",
    "201": "THERE'S NO POINT IN SUSPENDING A DEMONSTRATION GAME."
  },
  "classMessages": [
    [
      35,
      "YOU ARE OBVIOUSLY A RANK AMATEUR.  BETTER LUCK NEXT TIME."
    ],
    [
      100,
      "YOUR SCORE QUALIFIES YOU AS A NOVICE CLASS ADVENTURER."
    ],
    [
      130,
      "YOU HAVE ACHIEVED THE RATING: \"EXPERIENCED ADVENTURER\"."
    ],
    [
      200,
      "YOU MAY NOW CONSIDER YOURSELF A \"SEASONED ADVENTURER\"."
    ],
    [
      250,
      "YOU HAVE REACHED \"JUNIOR MASTER\" STATUS."
    ],
    [
      300,
      "YOUR SCORE PUTS YOU IN MASTER ADVENTURER CLASS C."
    ],
    [
      330,
      "YOUR SCORE PUTS YOU IN MASTER ADVENTURER CLASS B."
    ],
    [
      349,
      "YOUR SCORE PUTS YOU IN MASTER ADVENTURER CLASS A."
    ],
    [
      9999,
      "ALL OF ADVENTUREDOM GIVES TRIBUTE TO YOU, ADVENTURER GRANDMASTER!"
    ]
  ],
  "hints": {
    "2": {
      "n": 2,
      "turnsNeeded": 9999,
      "penalty": 10,
      "question": 0,
      "message": 0,
      "rooms": []
    },
    "3": {
      "n": 3,
      "turnsNeeded": 9999,
      "penalty": 5,
      "question": 0,
      "message": 0,
      "rooms": []
    },
    "4": {
      "n": 4,
      "turnsNeeded": 4,
      "penalty": 2,
      "question": 62,
      "message": 63,
      "rooms": [
        8
      ]
    },
    "5": {
      "n": 5,
      "turnsNeeded": 5,
      "penalty": 2,
      "question": 18,
      "message": 19,
      "rooms": [
        13
      ]
    },
    "6": {
      "n": 6,
      "turnsNeeded": 8,
      "penalty": 2,
      "question": 20,
      "message": 21,
      "rooms": [
        19
      ]
    },
    "7": {
      "n": 7,
      "turnsNeeded": 75,
      "penalty": 4,
      "question": 176,
      "message": 177,
      "rooms": [
        42,
        43,
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        80,
        81,
        82,
        86,
        87
      ]
    },
    "8": {
      "n": 8,
      "turnsNeeded": 25,
      "penalty": 5,
      "question": 178,
      "message": 179,
      "rooms": [
        99,
        100,
        101
      ]
    },
    "9": {
      "n": 9,
      "turnsNeeded": 20,
      "penalty": 3,
      "question": 180,
      "message": 181,
      "rooms": [
        108
      ]
    }
  }
};
