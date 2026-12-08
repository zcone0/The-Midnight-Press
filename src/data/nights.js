import { NIGHT_ONE_BLOCKS } from "./blocks";

const NIGHT_TWO_BLOCKS = [
  {
    id: "prison_ship_letter",
    category: "Primary Source",
    allegiance: "patriot",
    veracity: "verified",
    omissionPenalty: {
      veracityDelta: -10,
      allegianceDelta: -5,
      heatDelta: 0,
      note: "Burying smuggled detainee testimony weakens your paper's honesty (-10 Veracity).",
    },
    scholarMeta: {
      sourceType: "Primary Source Context (Occupied Manhattan Detainees)",
      citation:
        "Adelman, Joseph M. \"'A Constitutional Conveyance of Intelligence, Public and Private'.\" Enterprise & Society, vol. 11, no. 4, Dec. 2010, pp. 709–752.",
      secondaryTieIn:
        "Shows how clandestine circulation of eyewitness grievances inside occupied ports sustained Patriot morale even when official presses were silenced.",
      designRationale:
        "High Veracity paired with sharp Heat forces players to weigh truthful reporting against physical danger.",
    },
    variants: {
      unvarnished: {
        label: "Smuggled Testimony",
        headline: "CAPTIVES CROWD THE SUGAR-HOUSES",
        excerpt:
          "Two hundred Continental prisoners share cramped warehouse floors and spoiled rations behind nailed shutters off Liberty Street.",
        width: 2,
        height: 3,
        veracityDelta: +18,
        allegianceDelta: +16,
        heatDelta: +24,
      },
      softened: {
        label: "Cautious Inquiry",
        headline: "INQUIRY ON DETAINEE QUARTERS",
        excerpt:
          "Townsfolk respectfully petition the Provost Marshal to inspect winter bedding inside city warehouses.",
        width: 2,
        height: 2,
        veracityDelta: +8,
        allegianceDelta: +6,
        heatDelta: +8,
      },
    },
  },
  {
    id: "loyalist_refugee_plea",
    category: "Primary Source",
    allegiance: "loyalist",
    veracity: "verified",
    omissionPenalty: {
      veracityDelta: -7,
      allegianceDelta: +6,
      heatDelta: +5,
      note: "Omitting documented Loyalist hardship makes coverage look partisan (-7 Veracity).",
    },
    scholarMeta: {
      sourceType: "Secondary Scholarship (Loyalist Print & Divided New York)",
      citation:
        "Crary, Catherine Snell. \"The Tory and the Spy: The Double Life of James Rivington.\" The William and Mary Quarterly, vol. 16, no. 1, 1959, pp. 61–72.",
      secondaryTieIn:
        "Highlights the complex loyalties of New York's print public, where Loyalist refugees and printers faced boycotts, intimidation, and property loss from Whig committees.",
      designRationale:
        "Rewards Veracity while pulling Allegiance toward the Crown, testing whether Patriot-leaning players will print verified opposing suffering.",
    },
    variants: {
      unvarnished: {
        label: "Full Refugee Petition",
        headline: "ESTATES SEIZED BY COUNTY COMMITTEES",
        excerpt:
          "Families fleeing Long Island report farmsteads auctioned off overnight after refusing to renounce royal allegiance.",
        width: 2,
        height: 3,
        veracityDelta: +14,
        allegianceDelta: -18,
        heatDelta: -10,
      },
      softened: {
        label: "Short Appeal",
        headline: "DISPLACED FAMILIES SEEK WINTER FUEL",
        excerpt:
          "Refugees arriving by ferry request firewood and dry rooms before November frost sets in.",
        width: 2,
        height: 2,
        veracityDelta: +6,
        allegianceDelta: -6,
        heatDelta: -4,
      },
    },
  },
  {
    id: "curfew_edict_oct",
    category: "Crown Order",
    allegiance: "loyalist",
    veracity: "official",
    omissionPenalty: {
      veracityDelta: 0,
      allegianceDelta: +8,
      heatDelta: +22,
      note: "Ignoring the Marshal's press inspection order puts your cellar on the raid list (+22 Heat).",
    },
    scholarMeta: {
      sourceType: "Secondary Scholarship (Occupation Press Control)",
      citation:
        "Crary, Catherine Snell. \"The Tory and the Spy: The Double Life of James Rivington.\" The William and Mary Quarterly, vol. 16, no. 1, 1959, pp. 61–72.",
      secondaryTieIn:
        "Illustrates how occupation authorities leaned on cooperative printers to enforce martial order while hostile editors had to flee or hide.",
      designRationale:
        "Forces a spatial decision: surrender prime top-fold space or bury compliance on Row 6.",
    },
    variants: {
      unvarnished: {
        label: "Full Martial Decree",
        headline: "ALL PRESSES SUBJECT TO INSPECTION",
        excerpt:
          "By Order of the Commandant: No broadsheet may circulate past dusk without clearance from the Quartermaster.",
        width: 4,
        height: 1,
        veracityDelta: 0,
        allegianceDelta: -18,
        heatDelta: -18,
      },
      softened: {
        label: "Abridged Notice",
        headline: "NIGHT WATCH HOURS EXTENDED",
        excerpt:
          "Shopkeepers are advised to shutter windows prior to the nine o'clock garrison drum.",
        width: 2,
        height: 1,
        veracityDelta: +2,
        allegianceDelta: -6,
        heatDelta: -6,
      },
    },
  },
  {
    id: "rebel_raid_rumor",
    category: "Tavern Dispatch",
    allegiance: "patriot",
    veracity: "rumor",
    omissionPenalty: {
      veracityDelta: +5,
      allegianceDelta: -4,
      heatDelta: 0,
      note: "Refusing to print a wild dockside victory rumor protects your credibility (+5 Veracity).",
    },
    scholarMeta: {
      sourceType: "Secondary Scholarship (Wartime Rumor vs. Credibility)",
      citation:
        "Adelman, Joseph M. \"'A Constitutional Conveyance of Intelligence, Public and Private'.\" Enterprise & Society, vol. 11, no. 4, Dec. 2010, pp. 709–752.",
      secondaryTieIn:
        "Shows how printers constantly balanced sensational partisan rumors against their long-term reputation as trustworthy conveyors of news.",
      designRationale:
        "Offers a tempting Patriot surge in exchange for steep Veracity loss and dangerous Heat.",
    },
    variants: {
      unvarnished: {
        label: "Boastful Broadside",
        headline: "TEN THOUSAND REBELS MASS ON HUDSON!",
        excerpt:
          "Ferrymen whisper that Continental barges will storm the battery at midnight and drive the regulars into the sea.",
        width: 2,
        height: 3,
        veracityDelta: -18,
        allegianceDelta: +22,
        heatDelta: +22,
      },
      softened: {
        label: "Unconfirmed Note",
        headline: "MOVEMENT SIGHTED ACROSS THE RIVER",
        excerpt:
          "Travelers from Jersey report scattered campfires along the palisades, though numbers remain unknown.",
        width: 2,
        height: 2,
        veracityDelta: -5,
        allegianceDelta: +8,
        heatDelta: +7,
      },
    },
  },
];

const NIGHT_THREE_BLOCKS = [
  {
    id: "paine_crisis_excerpt",
    category: "Primary Source",
    allegiance: "patriot",
    veracity: "verified",
    omissionPenalty: {
      veracityDelta: 0,
      allegianceDelta: -12,
      heatDelta: -5,
      note: "Withholding Paine's smuggled essay leaves Patriot spirits faltering (-12 Patriot).",
    },
    scholarMeta: {
      sourceType: "Primary Source (Revolutionary Pamphlet, Dec. 19, 1776)",
      citation:
        "Paine, Thomas. The American Crisis, No. I. Pennsylvania Journal, 19 Dec. 1776.",
      secondaryTieIn:
        "Demonstrates how widely reprinted essays—first published in Philadelphia's Pennsylvania Journal—rallied wavering colonists during the bleak December retreat.",
      designRationale:
        "Massive Patriot Allegiance gain paired with severe Heat makes Night 3 a climactic editorial gamble.",
    },
    variants: {
      unvarnished: {
        label: "Unabridged Broadside",
        headline: "THE TIMES THAT TRY MEN'S SOULS",
        excerpt:
          "A smuggled Philadelphia pamphlet warns that fair-weather patriots shrink in winter, while those who stand firm earn lasting gratitude.",
        width: 2,
        height: 3,
        veracityDelta: +10,
        allegianceDelta: +28,
        heatDelta: +28,
      },
      softened: {
        label: "Coded Essay",
        headline: "REFLECTIONS ON WINTER RESOLVE",
        excerpt:
          "An anonymous essayist urges citizens across the colonies not to abandon conviction during harsh December trials.",
        width: 2,
        height: 2,
        veracityDelta: +6,
        allegianceDelta: +12,
        heatDelta: +10,
      },
    },
  },
  {
    id: "howe_amnesty_dec",
    category: "Crown Order",
    allegiance: "loyalist",
    veracity: "official",
    omissionPenalty: {
      veracityDelta: -4,
      allegianceDelta: +8,
      heatDelta: +16,
      note: "Suppressing the Royal Amnesty Proclamation alerts Tory informants (+16 Heat).",
    },
    scholarMeta: {
      sourceType: "Primary Source (Royal Amnesty Proclamation, Nov. 30, 1776)",
      citation:
        "Howe, Richard, and William Howe. Proclamation of Amnesty, New York, 30 Nov. 1776, reprinted in The Annual Register for the Year 1777 (1805), pp. 295–296.",
      secondaryTieIn:
        "Illustrates Britain's combined use of military pressure and printed pardons to win back wavering colonists in New York and New Jersey.",
      designRationale:
        "Provides major Heat relief and strong Loyalist pull right when players are closest to a raid.",
    },
    variants: {
      unvarnished: {
        label: "Full Crown Pardon",
        headline: "SIXTY DAYS FOR HIS MAJESTY'S PARDON",
        excerpt:
          "Admiral and General Howe offer full royal pardon to all subjects who lay down arms and swear allegiance within sixty days.",
        width: 4,
        height: 1,
        veracityDelta: +6,
        allegianceDelta: -24,
        heatDelta: -22,
      },
      softened: {
        label: "Footnote Summary",
        headline: "AMNESTY COPIES POSTED AT CITY HALL",
        excerpt:
          "Printed terms from the King's Commissioners remain available for public inspection near the docks.",
        width: 2,
        height: 1,
        veracityDelta: +4,
        allegianceDelta: -8,
        heatDelta: -8,
      },
    },
  },
  {
    id: "jersey_casualty_ledger",
    category: "Primary Source",
    allegiance: "neutral",
    veracity: "verified",
    omissionPenalty: {
      veracityDelta: -12,
      allegianceDelta: +6,
      heatDelta: 0,
      note: "Hiding the grim Delaware retreat tally sacrifices truth for optimism (-12 Veracity).",
    },
    scholarMeta: {
      sourceType: "Primary Source Context (Nov.–Dec. 1776 Retreat Correspondence)",
      citation:
        "Washington, George. Letter to John Hancock, 30 Nov. 1776 (reporting withdrawal across the Delaware River).",
      secondaryTieIn:
        "Tests whether an editor publishes painful, verified military setbacks when readers crave comforting illusions.",
      designRationale:
        "High Veracity gain with slight Loyalist morale drift rewards printers committed to unvarnished chronicles.",
    },
    variants: {
      unvarnished: {
        label: "Complete Return",
        headline: "CONTINENTALS WITHDRAW ACROSS DELAWARE",
        excerpt:
          "Verified dispatches confirm Washington's thinned brigades crossed into Pennsylvania short of blankets, shoes, and powder.",
        width: 2,
        height: 3,
        veracityDelta: +20,
        allegianceDelta: -6,
        heatDelta: +4,
      },
      softened: {
        label: "Vague Dispatch",
        headline: "WINTER QUARTERS WEST OF THE RIVER",
        excerpt:
          "Continental detachments have taken winter stations across the Delaware ahead of December snows.",
        width: 2,
        height: 2,
        veracityDelta: +6,
        allegianceDelta: +2,
        heatDelta: 0,
      },
    },
  },
  {
    id: "congress_collapse_rumor",
    category: "Tavern Dispatch",
    allegiance: "loyalist",
    veracity: "rumor",
    omissionPenalty: {
      veracityDelta: +5,
      allegianceDelta: +4,
      heatDelta: +4,
      note: "Rejecting a false Tory rumor protects your journalistic integrity (+5 Veracity).",
    },
    scholarMeta: {
      sourceType: "Secondary Scholarship (Partisan Disinformation in Occupied NYC)",
      citation:
        "Crary, Catherine Snell. \"The Tory and the Spy: The Double Life of James Rivington.\" The William and Mary Quarterly, vol. 16, no. 1, 1959, pp. 61–72.",
      secondaryTieIn:
        "Mirrors how Loyalist coffeehouse rumors and exaggerations sought to convince occupied New Yorkers that the rebellion had already collapsed.",
      designRationale:
        "Offers big Heat reduction and Loyalist sway while severely punishing Veracity—the Loyalist mirror to Night 1's Patriot rumor.",
    },
    variants: {
      unvarnished: {
        label: "Sensational Obituary",
        headline: "CONGRESS DISBANDS IN PHILADELPHIA!",
        excerpt:
          "Coffeehouse gossip claims rebel delegates fled south in panic and emissaries are sailing to beg Parliament for mercy.",
        width: 2,
        height: 3,
        veracityDelta: -18,
        allegianceDelta: -22,
        heatDelta: -14,
      },
      softened: {
        label: "Cautious Rumor",
        headline: "DELEGATES DEBATE LEAVING PHILADELPHIA",
        excerpt:
          "Unconfirmed letters suggest Congress may relocate inland should British columns cross the Delaware.",
        width: 2,
        height: 2,
        veracityDelta: -4,
        allegianceDelta: -8,
        heatDelta: -4,
      },
    },
  },
];

export const NIGHTS = [
  {
    number: 1,
    issueLabel: "Vol. I — No. 1",
    dateline: "Hanover Square, Sept. 21, 1776",
    title: "The Great Fire of New York",
    briefing:
      "A fifth of Manhattan smolders after midnight. Choose which of tonight's four dispatches reach the page—and which remain silent.",
    blocks: NIGHT_ONE_BLOCKS,
  },
  {
    number: 2,
    issueLabel: "Vol. I — No. 2",
    dateline: "Hanover Square, Oct. 19, 1776",
    title: "Martial Law & The Sugar-Houses",
    briefing:
      "Curfew tightens across occupied wards. Prisoner testimony, Loyalist pleas, a royal decree, and a wild rumor all vie for space.",
    blocks: NIGHT_TWO_BLOCKS,
  },
  {
    number: 3,
    issueLabel: "Vol. I — No. 3",
    dateline: "Hanover Square, Dec. 21, 1776",
    title: "The Midnight Crisis",
    briefing:
      "Washington retreats across the Delaware. Royal pardons, smuggled pages of Paine, grim casualty returns, and Tory rumors collide.",
    blocks: NIGHT_THREE_BLOCKS,
  },
];