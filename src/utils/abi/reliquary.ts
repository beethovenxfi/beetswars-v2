// Typed excerpt of Reliquary.json: only the functions used by the app, plus all custom errors
export const reliquaryAbi = [
  {
    inputs: [
      {
        internalType: "uint256",
        name: "fromId",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "toId",
        type: "uint256",
      },
    ],
    name: "merge",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "relicPositionsOfOwner",
    outputs: [
      {
        internalType: "uint256[]",
        name: "relicIds",
        type: "uint256[]",
      },
      {
        components: [
          {
            internalType: "uint256",
            name: "amount",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "rewardDebt",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "rewardCredit",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "entry",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "poolId",
            type: "uint256",
          },
          {
            internalType: "uint256",
            name: "level",
            type: "uint256",
          },
        ],
        internalType: "struct PositionInfo[]",
        name: "positionInfos",
        type: "tuple[]",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "from",
        type: "address",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "tokenId",
        type: "uint256",
      },
    ],
    name: "safeTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "fromId",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "toId",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
    ],
    name: "shift",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "fromId",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
    ],
    name: "split",
    outputs: [
      {
        internalType: "uint256",
        name: "newId",
        type: "uint256",
      },
    ],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "ArrayLengthMismatch",
    type: "error",
  },
  {
    inputs: [],
    name: "BurningPrincipal",
    type: "error",
  },
  {
    inputs: [],
    name: "BurningRewards",
    type: "error",
  },
  {
    inputs: [],
    name: "DuplicateRelicIds",
    type: "error",
  },
  {
    inputs: [],
    name: "EmptyArray",
    type: "error",
  },
  {
    inputs: [],
    name: "MaxEmissionRateExceeded",
    type: "error",
  },
  {
    inputs: [],
    name: "MergingEmptyRelics",
    type: "error",
  },
  {
    inputs: [],
    name: "NonExistentPool",
    type: "error",
  },
  {
    inputs: [],
    name: "NonExistentRelic",
    type: "error",
  },
  {
    inputs: [],
    name: "NonZeroFirstMaturity",
    type: "error",
  },
  {
    inputs: [],
    name: "NotApprovedOrOwner",
    type: "error",
  },
  {
    inputs: [],
    name: "NotOwner",
    type: "error",
  },
  {
    inputs: [],
    name: "RelicsNotOfSamePool",
    type: "error",
  },
  {
    inputs: [],
    name: "RewardTokenAsPoolToken",
    type: "error",
  },
  {
    inputs: [],
    name: "UnsortedMaturityLevels",
    type: "error",
  },
  {
    inputs: [],
    name: "ZeroAmount",
    type: "error",
  },
  {
    inputs: [],
    name: "ZeroTotalAllocPoint",
    type: "error",
  },
] as const;
