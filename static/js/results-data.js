/* Quantitative results transcribed from the supplied TIP manuscript.
 * All reported values are preserved; CT 100k/200k pairs are separate rows.
 */
window.MEDUET_RESULTS = {
  "source": {
    "file": "MeDUET_TIP.pdf",
    "sha256": "d729e43deb87699fc5a46151567d9128f30c64a6f87e940729855457afc171b3",
    "tables": [
      "II",
      "III",
      "IV",
      "V"
    ],
    "note": "The current TIP manuscript inserts a mechanism summary as Table I. The four main quantitative comparisons therefore correspond to Tables II–V."
  },
  "tasks": [
    {
      "id": "synthesis",
      "label": "Synthesis",
      "datasets": [
        {
          "id": "voco-10k",
          "label": "VoCo-10k · CT",
          "modality": "CT",
          "sourceTable": "II",
          "sourcePage": 6,
          "title": "3D CT synthesis",
          "metric": "Image quality and diversity",
          "columns": [
            {
              "key": "fid",
              "label": "FID",
              "direction": "min",
              "precision": 4
            },
            {
              "key": "mmd",
              "label": "MMD",
              "direction": "min",
              "precision": 4
            },
            {
              "key": "ms-ssim",
              "label": "MS-SSIM",
              "direction": "min",
              "precision": 4
            }
          ],
          "rows": [
            {
              "method": "WDM",
              "group": "Medical image synthesis",
              "ours": false,
              "values": [
                0.9668,
                0.6612,
                0.2284
              ],
              "display": [
                "0.9668",
                "0.6612",
                "0.2284"
              ],
              "reference": 53
            },
            {
              "method": "MedSyn",
              "group": "Medical image synthesis",
              "ours": false,
              "values": [
                0.9873,
                0.6734,
                0.2325
              ],
              "display": [
                "0.9873",
                "0.6734",
                "0.2325"
              ],
              "reference": 54
            },
            {
              "method": "MAISI",
              "group": "Medical image synthesis",
              "ours": false,
              "values": [
                0.9139,
                0.6292,
                0.2057
              ],
              "display": [
                "0.9139",
                "0.6292",
                "0.2057"
              ],
              "reference": 19
            },
            {
              "method": "3D MedDiffusion",
              "group": "Medical image synthesis",
              "ours": false,
              "values": [
                0.9216,
                0.6327,
                0.2032
              ],
              "display": [
                "0.9216",
                "0.6327",
                "0.2032"
              ],
              "reference": 9
            },
            {
              "method": "DiT-B/4†",
              "group": "General diffusion",
              "ours": false,
              "values": [
                0.9207,
                0.6329,
                0.1957
              ],
              "display": [
                "0.9207",
                "0.6329",
                "0.1957"
              ],
              "backbone": "DiT-B/4",
              "condition": "metadata",
              "iterations": 0
            },
            {
              "method": "DiT-B/4‡",
              "group": "General diffusion",
              "ours": false,
              "values": [
                0.9074,
                0.6175,
                0.1906
              ],
              "display": [
                "0.9074",
                "0.6175",
                "0.1906"
              ],
              "backbone": "DiT-B/4",
              "condition": "content + style",
              "iterations": 0
            },
            {
              "method": "DiT-B/4 + MeDUET (100k)†",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.8763,
                0.6097,
                0.1892
              ],
              "display": [
                "0.8763",
                "0.6097",
                "0.1892"
              ],
              "iterations": 100000,
              "condition": "metadata",
              "backbone": "DiT-B/4"
            },
            {
              "method": "DiT-B/4 + MeDUET (200k)†",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.8727,
                0.6074,
                0.1876
              ],
              "display": [
                "0.8727",
                "0.6074",
                "0.1876"
              ],
              "iterations": 200000,
              "condition": "metadata",
              "backbone": "DiT-B/4"
            },
            {
              "method": "DiT-B/4 + MeDUET (100k)‡",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.8642,
                0.6028,
                0.1824
              ],
              "display": [
                "0.8642",
                "0.6028",
                "0.1824"
              ],
              "iterations": 100000,
              "condition": "content + style",
              "backbone": "DiT-B/4"
            },
            {
              "method": "DiT-B/4 + MeDUET (200k)‡",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.8611,
                0.6003,
                0.1803
              ],
              "display": [
                "0.8611",
                "0.6003",
                "0.1803"
              ],
              "iterations": 200000,
              "condition": "content + style",
              "backbone": "DiT-B/4"
            },
            {
              "method": "SiT-B/4†",
              "group": "General diffusion",
              "ours": false,
              "values": [
                0.867,
                0.6023,
                0.1834
              ],
              "display": [
                "0.8670",
                "0.6023",
                "0.1834"
              ],
              "backbone": "SiT-B/4",
              "condition": "metadata",
              "iterations": 0
            },
            {
              "method": "SiT-B/4‡",
              "group": "General diffusion",
              "ours": false,
              "values": [
                0.8533,
                0.6012,
                0.1798
              ],
              "display": [
                "0.8533",
                "0.6012",
                "0.1798"
              ],
              "backbone": "SiT-B/4",
              "condition": "content + style",
              "iterations": 0
            },
            {
              "method": "SiT-B/4 + MeDUET (100k)†",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.8039,
                0.5806,
                0.1712
              ],
              "display": [
                "0.8039",
                "0.5806",
                "0.1712"
              ],
              "iterations": 100000,
              "condition": "metadata",
              "backbone": "SiT-B/4"
            },
            {
              "method": "SiT-B/4 + MeDUET (200k)†",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.8011,
                0.5782,
                0.1692
              ],
              "display": [
                "0.8011",
                "0.5782",
                "0.1692"
              ],
              "iterations": 200000,
              "condition": "metadata",
              "backbone": "SiT-B/4"
            },
            {
              "method": "SiT-B/4 + MeDUET (100k)‡",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.7908,
                0.5627,
                0.1677
              ],
              "display": [
                "0.7908",
                "0.5627",
                "0.1677"
              ],
              "iterations": 100000,
              "condition": "content + style",
              "backbone": "SiT-B/4"
            },
            {
              "method": "SiT-B/4 + MeDUET (200k)‡",
              "group": "General diffusion",
              "ours": true,
              "values": [
                0.7874,
                0.5598,
                0.1659
              ],
              "display": [
                "0.7874",
                "0.5598",
                "0.1659"
              ],
              "iterations": 200000,
              "condition": "content + style",
              "backbone": "SiT-B/4"
            }
          ],
          "notes": [
            "† Predefined metadata conditioning. ‡ Learned content and style conditioning.",
            "100k / 200k indicate MeDUET pretraining steps; paired values in the paper are shown as separate rows.",
            "Evaluation uses 1,000 generated volumes. Lower MS-SSIM indicates greater diversity."
          ]
        },
        {
          "id": "brats-mri",
          "label": "BraTS 21 + 24 · MRI",
          "modality": "MRI",
          "sourceTable": "III",
          "sourcePage": 6,
          "title": "Cross-modality MRI synthesis",
          "metric": "Image quality and synthetic-to-real transfer",
          "columns": [
            {
              "key": "fid",
              "label": "FID",
              "direction": "min",
              "precision": 4
            },
            {
              "key": "mmd",
              "label": "MMD",
              "direction": "min",
              "precision": 4
            },
            {
              "key": "ms-ssim",
              "label": "MS-SSIM",
              "direction": "min",
              "precision": 4
            },
            {
              "key": "dice",
              "label": "Dice (%)",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "DiT-B/4†",
              "group": "DiT",
              "ours": false,
              "values": [
                2.5686,
                1.6514,
                0.2917,
                70.51
              ],
              "display": [
                "2.5686",
                "1.6514",
                "0.2917",
                "70.51±7.1"
              ],
              "backbone": "DiT-B/4",
              "condition": "modality one-hot"
            },
            {
              "method": "DiT-B/4‡",
              "group": "DiT",
              "ours": false,
              "values": [
                2.4753,
                1.6126,
                0.287,
                72.28
              ],
              "display": [
                "2.4753",
                "1.6126",
                "0.2870",
                "72.28±5.1"
              ],
              "backbone": "DiT-B/4",
              "condition": "content + style"
            },
            {
              "method": "DiT-B/4 + MeDUET†",
              "group": "DiT",
              "ours": true,
              "values": [
                2.4093,
                1.5307,
                0.2676,
                74.12
              ],
              "display": [
                "2.4093",
                "1.5307",
                "0.2676",
                "74.12±5.0"
              ],
              "backbone": "DiT-B/4",
              "condition": "modality one-hot"
            },
            {
              "method": "DiT-B/4 + MeDUET‡",
              "group": "DiT",
              "ours": true,
              "values": [
                2.3734,
                1.4863,
                0.269,
                74.94
              ],
              "display": [
                "2.3734",
                "1.4863",
                "0.2690",
                "74.94±6.2"
              ],
              "backbone": "DiT-B/4",
              "condition": "content + style"
            },
            {
              "method": "SiT-B/4†",
              "group": "SiT",
              "ours": false,
              "values": [
                2.4351,
                1.5072,
                0.2646,
                76.07
              ],
              "display": [
                "2.4351",
                "1.5072",
                "0.2646",
                "76.07±5.8"
              ],
              "backbone": "SiT-B/4",
              "condition": "modality one-hot"
            },
            {
              "method": "SiT-B/4‡",
              "group": "SiT",
              "ours": false,
              "values": [
                2.3526,
                1.4783,
                0.2539,
                76.22
              ],
              "display": [
                "2.3526",
                "1.4783",
                "0.2539",
                "76.22±7.7"
              ],
              "backbone": "SiT-B/4",
              "condition": "content + style"
            },
            {
              "method": "SiT-B/4 + MeDUET†",
              "group": "SiT",
              "ours": true,
              "values": [
                2.2029,
                1.3796,
                0.2518,
                77.45
              ],
              "display": [
                "2.2029",
                "1.3796",
                "0.2518",
                "77.45±4.6"
              ],
              "backbone": "SiT-B/4",
              "condition": "modality one-hot"
            },
            {
              "method": "SiT-B/4 + MeDUET‡",
              "group": "SiT",
              "ours": true,
              "values": [
                2.176,
                1.3436,
                0.2423,
                78.78
              ],
              "display": [
                "2.1760",
                "1.3436",
                "0.2423",
                "78.78±5.5"
              ],
              "backbone": "SiT-B/4",
              "condition": "content + style"
            }
          ],
          "notes": [
            "† Modality one-hot conditioning. ‡ Learned content and style conditioning.",
            "MRI synthesis uses combined BraTS 21 and BraTS 24 data (T1, T1ce, T2 and FLAIR).",
            "Synthetic-to-real Dice: nnU-Net trained on synthetic MRI and evaluated on held-out real BraTS volumes. Reported ± values are preserved."
          ]
        }
      ]
    },
    {
      "id": "segmentation",
      "label": "Segmentation",
      "datasets": [
        {
          "id": "btcv",
          "label": "BTCV",
          "modality": "CT",
          "sourceTable": "IV",
          "sourcePage": 8,
          "title": "BTCV segmentation",
          "metric": "Dice score (%) ↑",
          "columns": [
            {
              "key": "one-shot",
              "label": "1-shot",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "10pct",
              "label": "10%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "50pct",
              "label": "50%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "100pct",
              "label": "100%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "average",
              "label": "Avg",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                24.27,
                42.85,
                77.74,
                79.82,
                56.17
              ],
              "display": [
                "24.27",
                "42.85",
                "77.74",
                "79.82",
                "56.17"
              ],
              "reference": 35
            },
            {
              "method": "Swin-UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                27.71,
                51.33,
                78.83,
                80.53,
                59.6
              ],
              "display": [
                "27.71",
                "51.33",
                "78.83",
                "80.53",
                "59.60"
              ],
              "reference": 61
            },
            {
              "method": "MAE3D",
              "group": "General SSL",
              "ours": false,
              "values": [
                31.86,
                55.79,
                79.08,
                81.33,
                62.02
              ],
              "display": [
                "31.86",
                "55.79",
                "79.08",
                "81.33",
                "62.02"
              ],
              "reference": 62
            },
            {
              "method": "SimMIM",
              "group": "General SSL",
              "ours": false,
              "values": [
                34.73,
                56.34,
                74.86,
                76.03,
                60.49
              ],
              "display": [
                "34.73",
                "56.34",
                "74.86",
                "76.03",
                "60.49"
              ],
              "reference": 63
            },
            {
              "method": "MoCo v3",
              "group": "General SSL",
              "ours": false,
              "values": [
                26.82,
                38.27,
                77.91,
                79.54,
                55.64
              ],
              "display": [
                "26.82",
                "38.27",
                "77.91",
                "79.54",
                "55.64"
              ],
              "reference": 64
            },
            {
              "method": "Swin-UNETR",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                28.52,
                48.31,
                78.59,
                81.54,
                59.24
              ],
              "display": [
                "28.52",
                "48.31",
                "78.59",
                "81.54",
                "59.24"
              ],
              "reference": 61
            },
            {
              "method": "SwinMM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                28.77,
                47.93,
                79.26,
                81.81,
                59.44
              ],
              "display": [
                "28.77",
                "47.93",
                "79.26",
                "81.81",
                "59.44"
              ],
              "reference": 65
            },
            {
              "method": "GVSL",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                24.86,
                41.79,
                78.93,
                81.87,
                56.86
              ],
              "display": [
                "24.86",
                "41.79",
                "78.93",
                "81.87",
                "56.86"
              ],
              "reference": 24
            },
            {
              "method": "VoCo",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                63.33,
                77.85,
                81.52,
                83.85,
                76.64
              ],
              "display": [
                "63.33",
                "77.85",
                "81.52",
                "83.85",
                "76.64"
              ],
              "reference": 8
            },
            {
              "method": "GL-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                52.46,
                65.83,
                80.14,
                82.01,
                70.11
              ],
              "display": [
                "52.46",
                "65.83",
                "80.14",
                "82.01",
                "70.11"
              ],
              "reference": 47
            },
            {
              "method": "MIM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                60.53,
                74.2,
                80.3,
                81.97,
                74.25
              ],
              "display": [
                "60.53",
                "74.20",
                "80.30",
                "81.97",
                "74.25"
              ],
              "reference": 25
            },
            {
              "method": "Hi-End-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                69.59,
                78.56,
                82.75,
                84.53,
                78.86
              ],
              "display": [
                "69.59",
                "78.56",
                "82.75",
                "84.53",
                "78.86"
              ],
              "reference": 14
            },
            {
              "method": "MeDUET†",
              "group": "MeDUET",
              "ours": true,
              "values": [
                70.06,
                78.72,
                82.42,
                83.61,
                78.7
              ],
              "display": [
                "70.06",
                "78.72",
                "82.42",
                "83.61",
                "78.70"
              ]
            },
            {
              "method": "MeDUET‡",
              "group": "MeDUET",
              "ours": true,
              "values": [
                71.98,
                80.02,
                83.47,
                84.29,
                79.94
              ],
              "display": [
                "71.98",
                "80.02",
                "83.47",
                "84.29",
                "79.94"
              ]
            }
          ],
          "notes": [
            "† Without style augmentation. ‡ With learned-style augmentation.",
            "Columns show labeled training-data budgets; Avg is the mean over the four reported budgets.",
            "Mean Dice scores (%) are reproduced as reported in the paper."
          ]
        },
        {
          "id": "amos",
          "label": "AMOS",
          "modality": "CT",
          "sourceTable": "IV",
          "sourcePage": 8,
          "title": "AMOS segmentation",
          "metric": "Dice score (%) ↑",
          "columns": [
            {
              "key": "one-shot",
              "label": "1-shot",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "10pct",
              "label": "10%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "50pct",
              "label": "50%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "100pct",
              "label": "100%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "average",
              "label": "Avg",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                10.06,
                60.06,
                74.96,
                77.02,
                55.52
              ],
              "display": [
                "10.06",
                "60.06",
                "74.96",
                "77.02",
                "55.52"
              ],
              "reference": 35
            },
            {
              "method": "Swin-UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                9.59,
                63.45,
                80.16,
                82.51,
                58.93
              ],
              "display": [
                "9.59",
                "63.45",
                "80.16",
                "82.51",
                "58.93"
              ],
              "reference": 61
            },
            {
              "method": "MAE3D",
              "group": "General SSL",
              "ours": false,
              "values": [
                25.46,
                62.83,
                79.86,
                82.26,
                62.6
              ],
              "display": [
                "25.46",
                "62.83",
                "79.86",
                "82.26",
                "62.60"
              ],
              "reference": 62
            },
            {
              "method": "SimMIM",
              "group": "General SSL",
              "ours": false,
              "values": [
                22.63,
                63.7,
                78.56,
                80.83,
                61.43
              ],
              "display": [
                "22.63",
                "63.70",
                "78.56",
                "80.83",
                "61.43"
              ],
              "reference": 63
            },
            {
              "method": "MoCo v3",
              "group": "General SSL",
              "ours": false,
              "values": [
                19.67,
                65.76,
                79.66,
                81.95,
                61.76
              ],
              "display": [
                "19.67",
                "65.76",
                "79.66",
                "81.95",
                "61.76"
              ],
              "reference": 64
            },
            {
              "method": "Swin-UNETR",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                18.43,
                65.49,
                79.64,
                80.97,
                61.13
              ],
              "display": [
                "18.43",
                "65.49",
                "79.64",
                "80.97",
                "61.13"
              ],
              "reference": 61
            },
            {
              "method": "SwinMM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                16.93,
                68.57,
                80.46,
                81.13,
                61.77
              ],
              "display": [
                "16.93",
                "68.57",
                "80.46",
                "81.13",
                "61.77"
              ],
              "reference": 65
            },
            {
              "method": "GVSL",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                10.84,
                63.45,
                80.28,
                81.38,
                58.99
              ],
              "display": [
                "10.84",
                "63.45",
                "80.28",
                "81.38",
                "58.99"
              ],
              "reference": 24
            },
            {
              "method": "VoCo",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                38.8,
                73.34,
                81.8,
                84.44,
                69.59
              ],
              "display": [
                "38.80",
                "73.34",
                "81.80",
                "84.44",
                "69.59"
              ],
              "reference": 8
            },
            {
              "method": "GL-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                38.17,
                72.43,
                81.96,
                84.2,
                69.19
              ],
              "display": [
                "38.17",
                "72.43",
                "81.96",
                "84.20",
                "69.19"
              ],
              "reference": 47
            },
            {
              "method": "MIM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                40.56,
                73.59,
                81.87,
                84.72,
                70.19
              ],
              "display": [
                "40.56",
                "73.59",
                "81.87",
                "84.72",
                "70.19"
              ],
              "reference": 25
            },
            {
              "method": "Hi-End-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                46.21,
                75.84,
                82.04,
                84.98,
                72.27
              ],
              "display": [
                "46.21",
                "75.84",
                "82.04",
                "84.98",
                "72.27"
              ],
              "reference": 14
            },
            {
              "method": "MeDUET†",
              "group": "MeDUET",
              "ours": true,
              "values": [
                45.63,
                75.47,
                82.15,
                84.72,
                71.99
              ],
              "display": [
                "45.63",
                "75.47",
                "82.15",
                "84.72",
                "71.99"
              ]
            },
            {
              "method": "MeDUET‡",
              "group": "MeDUET",
              "ours": true,
              "values": [
                48.73,
                76.38,
                83.41,
                85.45,
                73.49
              ],
              "display": [
                "48.73",
                "76.38",
                "83.41",
                "85.45",
                "73.49"
              ]
            }
          ],
          "notes": [
            "† Without style augmentation. ‡ With learned-style augmentation.",
            "Columns show labeled training-data budgets; Avg is the mean over the four reported budgets.",
            "Mean Dice scores (%) are reproduced as reported in the paper."
          ]
        },
        {
          "id": "word",
          "label": "WORD",
          "modality": "CT",
          "sourceTable": "IV",
          "sourcePage": 8,
          "title": "WORD segmentation",
          "metric": "Dice score (%) ↑",
          "columns": [
            {
              "key": "one-shot",
              "label": "1-shot",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "10pct",
              "label": "10%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "50pct",
              "label": "50%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "100pct",
              "label": "100%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "average",
              "label": "Avg",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                30.89,
                73.76,
                76.43,
                78.73,
                64.95
              ],
              "display": [
                "30.89",
                "73.76",
                "76.43",
                "78.73",
                "64.95"
              ],
              "reference": 35
            },
            {
              "method": "Swin-UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                43.68,
                74.03,
                78.71,
                80.39,
                69.2
              ],
              "display": [
                "43.68",
                "74.03",
                "78.71",
                "80.39",
                "69.20"
              ],
              "reference": 61
            },
            {
              "method": "MAE3D",
              "group": "General SSL",
              "ours": false,
              "values": [
                39.23,
                72.53,
                76.82,
                78.97,
                66.89
              ],
              "display": [
                "39.23",
                "72.53",
                "76.82",
                "78.97",
                "66.89"
              ],
              "reference": 62
            },
            {
              "method": "SimMIM",
              "group": "General SSL",
              "ours": false,
              "values": [
                37.56,
                73.25,
                78.23,
                79.6,
                67.16
              ],
              "display": [
                "37.56",
                "73.25",
                "78.23",
                "79.60",
                "67.16"
              ],
              "reference": 63
            },
            {
              "method": "MoCo v3",
              "group": "General SSL",
              "ours": false,
              "values": [
                41.43,
                72.89,
                79.19,
                80.73,
                68.56
              ],
              "display": [
                "41.43",
                "72.89",
                "79.19",
                "80.73",
                "68.56"
              ],
              "reference": 64
            },
            {
              "method": "Swin-UNETR",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                48.16,
                75.07,
                80.37,
                81.79,
                71.35
              ],
              "display": [
                "48.16",
                "75.07",
                "80.37",
                "81.79",
                "71.35"
              ],
              "reference": 61
            },
            {
              "method": "SwinMM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                42.86,
                73.98,
                81.06,
                82.49,
                70.1
              ],
              "display": [
                "42.86",
                "73.98",
                "81.06",
                "82.49",
                "70.10"
              ],
              "reference": 65
            },
            {
              "method": "GVSL",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                37.87,
                74.1,
                80.78,
                82.36,
                68.78
              ],
              "display": [
                "37.87",
                "74.10",
                "80.78",
                "82.36",
                "68.78"
              ],
              "reference": 24
            },
            {
              "method": "VoCo",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                64.24,
                77.28,
                82.48,
                84.06,
                77.02
              ],
              "display": [
                "64.24",
                "77.28",
                "82.48",
                "84.06",
                "77.02"
              ],
              "reference": 8
            },
            {
              "method": "GL-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                62.6,
                75.42,
                81.74,
                83.17,
                75.73
              ],
              "display": [
                "62.60",
                "75.42",
                "81.74",
                "83.17",
                "75.73"
              ],
              "reference": 47
            },
            {
              "method": "MIM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                60.58,
                77.03,
                82.29,
                83.98,
                75.97
              ],
              "display": [
                "60.58",
                "77.03",
                "82.29",
                "83.98",
                "75.97"
              ],
              "reference": 25
            },
            {
              "method": "Hi-End-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                73.52,
                79.57,
                82.73,
                84.37,
                80.05
              ],
              "display": [
                "73.52",
                "79.57",
                "82.73",
                "84.37",
                "80.05"
              ],
              "reference": 14
            },
            {
              "method": "MeDUET†",
              "group": "MeDUET",
              "ours": true,
              "values": [
                75.72,
                79.2,
                81.93,
                83.85,
                80.18
              ],
              "display": [
                "75.72",
                "79.20",
                "81.93",
                "83.85",
                "80.18"
              ]
            },
            {
              "method": "MeDUET‡",
              "group": "MeDUET",
              "ours": true,
              "values": [
                76.29,
                80.89,
                82.98,
                84.43,
                81.15
              ],
              "display": [
                "76.29",
                "80.89",
                "82.98",
                "84.43",
                "81.15"
              ]
            }
          ],
          "notes": [
            "† Without style augmentation. ‡ With learned-style augmentation.",
            "Columns show labeled training-data budgets; Avg is the mean over the four reported budgets.",
            "Mean Dice scores (%) are reproduced as reported in the paper."
          ]
        },
        {
          "id": "brats21",
          "label": "BraTS 21",
          "modality": "MRI",
          "sourceTable": "IV",
          "sourcePage": 8,
          "title": "BraTS 21 segmentation",
          "metric": "Dice score (%) ↑",
          "columns": [
            {
              "key": "one-shot",
              "label": "1-shot",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "10pct",
              "label": "10%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "50pct",
              "label": "50%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "100pct",
              "label": "100%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "average",
              "label": "Avg",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                53.6,
                72.36,
                87.12,
                88.78,
                75.47
              ],
              "display": [
                "53.60",
                "72.36",
                "87.12",
                "88.78",
                "75.47"
              ],
              "reference": 35
            },
            {
              "method": "Swin-UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                55.95,
                72.66,
                87.39,
                89.01,
                76.25
              ],
              "display": [
                "55.95",
                "72.66",
                "87.39",
                "89.01",
                "76.25"
              ],
              "reference": 61
            },
            {
              "method": "MAE3D",
              "group": "General SSL",
              "ours": false,
              "values": [
                48.53,
                71.59,
                86.42,
                88.15,
                73.67
              ],
              "display": [
                "48.53",
                "71.59",
                "86.42",
                "88.15",
                "73.67"
              ],
              "reference": 62
            },
            {
              "method": "SimMIM",
              "group": "General SSL",
              "ours": false,
              "values": [
                42.29,
                71.74,
                87.05,
                88.67,
                72.44
              ],
              "display": [
                "42.29",
                "71.74",
                "87.05",
                "88.67",
                "72.44"
              ],
              "reference": 63
            },
            {
              "method": "MoCo v3",
              "group": "General SSL",
              "ours": false,
              "values": [
                36.72,
                72.16,
                86.72,
                88.32,
                70.98
              ],
              "display": [
                "36.72",
                "72.16",
                "86.72",
                "88.32",
                "70.98"
              ],
              "reference": 64
            },
            {
              "method": "Swin-UNETR",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                47.17,
                70.53,
                87.15,
                88.94,
                73.45
              ],
              "display": [
                "47.17",
                "70.53",
                "87.15",
                "88.94",
                "73.45"
              ],
              "reference": 61
            },
            {
              "method": "SwinMM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                38.51,
                70.17,
                87.44,
                89.27,
                71.35
              ],
              "display": [
                "38.51",
                "70.17",
                "87.44",
                "89.27",
                "71.35"
              ],
              "reference": 65
            },
            {
              "method": "GVSL",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                60.2,
                74.51,
                85.94,
                87.62,
                77.07
              ],
              "display": [
                "60.20",
                "74.51",
                "85.94",
                "87.62",
                "77.07"
              ],
              "reference": 24
            },
            {
              "method": "VoCo",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                49.76,
                71.8,
                86.93,
                88.81,
                74.33
              ],
              "display": [
                "49.76",
                "71.80",
                "86.93",
                "88.81",
                "74.33"
              ],
              "reference": 8
            },
            {
              "method": "GL-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                46.83,
                72.49,
                86.23,
                88.46,
                73.5
              ],
              "display": [
                "46.83",
                "72.49",
                "86.23",
                "88.46",
                "73.50"
              ],
              "reference": 47
            },
            {
              "method": "MIM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                52.46,
                73.18,
                86.74,
                88.19,
                75.14
              ],
              "display": [
                "52.46",
                "73.18",
                "86.74",
                "88.19",
                "75.14"
              ],
              "reference": 25
            },
            {
              "method": "Hi-End-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                63.68,
                76.73,
                88.31,
                90.83,
                79.89
              ],
              "display": [
                "63.68",
                "76.73",
                "88.31",
                "90.83",
                "79.89"
              ],
              "reference": 14
            },
            {
              "method": "MeDUET†",
              "group": "MeDUET",
              "ours": true,
              "values": [
                64.83,
                75.9,
                88.09,
                90.62,
                79.86
              ],
              "display": [
                "64.83",
                "75.90",
                "88.09",
                "90.62",
                "79.86"
              ]
            },
            {
              "method": "MeDUET‡",
              "group": "MeDUET",
              "ours": true,
              "values": [
                67.79,
                77.36,
                88.98,
                91.35,
                81.37
              ],
              "display": [
                "67.79",
                "77.36",
                "88.98",
                "91.35",
                "81.37"
              ]
            }
          ],
          "notes": [
            "† Without style augmentation. ‡ With learned-style augmentation.",
            "Columns show labeled training-data budgets; Avg is the mean over the four reported budgets.",
            "Mean Dice scores (%) are reproduced as reported in the paper."
          ]
        },
        {
          "id": "autopet3",
          "label": "AutoPET III",
          "modality": "PET",
          "sourceTable": "IV",
          "sourcePage": 8,
          "title": "AutoPET III segmentation",
          "metric": "Dice score (%) ↑",
          "columns": [
            {
              "key": "one-shot",
              "label": "1-shot",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "10pct",
              "label": "10%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "50pct",
              "label": "50%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "100pct",
              "label": "100%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "average",
              "label": "Avg",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                13.09,
                31.82,
                45.1,
                47.51,
                34.38
              ],
              "display": [
                "13.09",
                "31.82",
                "45.10",
                "47.51",
                "34.38"
              ],
              "reference": 35
            },
            {
              "method": "Swin-UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                15.83,
                30.49,
                44.83,
                46.83,
                34.5
              ],
              "display": [
                "15.83",
                "30.49",
                "44.83",
                "46.83",
                "34.50"
              ],
              "reference": 61
            },
            {
              "method": "MAE3D",
              "group": "General SSL",
              "ours": false,
              "values": [
                18.1,
                29.93,
                43.09,
                45.5,
                34.16
              ],
              "display": [
                "18.10",
                "29.93",
                "43.09",
                "45.50",
                "34.16"
              ],
              "reference": 62
            },
            {
              "method": "SimMIM",
              "group": "General SSL",
              "ours": false,
              "values": [
                14.29,
                28.71,
                44.29,
                45.82,
                33.28
              ],
              "display": [
                "14.29",
                "28.71",
                "44.29",
                "45.82",
                "33.28"
              ],
              "reference": 63
            },
            {
              "method": "MoCo v3",
              "group": "General SSL",
              "ours": false,
              "values": [
                12.48,
                29.56,
                43.37,
                46.23,
                32.91
              ],
              "display": [
                "12.48",
                "29.56",
                "43.37",
                "46.23",
                "32.91"
              ],
              "reference": 64
            },
            {
              "method": "Swin-UNETR",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                17.1,
                31.59,
                45.06,
                48.5,
                35.56
              ],
              "display": [
                "17.10",
                "31.59",
                "45.06",
                "48.50",
                "35.56"
              ],
              "reference": 61
            },
            {
              "method": "SwinMM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                20.17,
                30.46,
                44.67,
                47.63,
                35.73
              ],
              "display": [
                "20.17",
                "30.46",
                "44.67",
                "47.63",
                "35.73"
              ],
              "reference": 65
            },
            {
              "method": "GVSL",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                23.89,
                34.73,
                44.16,
                47.35,
                37.53
              ],
              "display": [
                "23.89",
                "34.73",
                "44.16",
                "47.35",
                "37.53"
              ],
              "reference": 24
            },
            {
              "method": "VoCo",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                27.09,
                36.39,
                46.22,
                49.37,
                39.77
              ],
              "display": [
                "27.09",
                "36.39",
                "46.22",
                "49.37",
                "39.77"
              ],
              "reference": 8
            },
            {
              "method": "GL-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                25.43,
                35.72,
                45.9,
                48.22,
                38.82
              ],
              "display": [
                "25.43",
                "35.72",
                "45.90",
                "48.22",
                "38.82"
              ],
              "reference": 47
            },
            {
              "method": "MIM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                25.92,
                34.58,
                45.57,
                48.06,
                38.53
              ],
              "display": [
                "25.92",
                "34.58",
                "45.57",
                "48.06",
                "38.53"
              ],
              "reference": 25
            },
            {
              "method": "Hi-End-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                28.73,
                37.14,
                47.13,
                48.99,
                40.5
              ],
              "display": [
                "28.73",
                "37.14",
                "47.13",
                "48.99",
                "40.50"
              ],
              "reference": 14
            },
            {
              "method": "MeDUET†",
              "group": "MeDUET",
              "ours": true,
              "values": [
                30.8,
                37.82,
                48.29,
                50.05,
                41.74
              ],
              "display": [
                "30.80",
                "37.82",
                "48.29",
                "50.05",
                "41.74"
              ]
            },
            {
              "method": "MeDUET‡",
              "group": "MeDUET",
              "ours": true,
              "values": [
                32.74,
                39.17,
                48.43,
                50.56,
                42.73
              ],
              "display": [
                "32.74",
                "39.17",
                "48.43",
                "50.56",
                "42.73"
              ]
            }
          ],
          "notes": [
            "† Without style augmentation. ‡ With learned-style augmentation.",
            "Columns show labeled training-data budgets; Avg is the mean over the four reported budgets.",
            "Mean Dice scores (%) are reproduced as reported in the paper."
          ]
        }
      ]
    },
    {
      "id": "classification",
      "label": "Classification",
      "datasets": [
        {
          "id": "cc-ccii",
          "label": "CC-CCII",
          "modality": "CT",
          "sourceTable": "V",
          "sourcePage": 8,
          "title": "CC-CCII classification",
          "metric": "Accuracy (%) ↑",
          "columns": [
            {
              "key": "10pct",
              "label": "10%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "50pct",
              "label": "50%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "100pct",
              "label": "100%",
              "direction": "max",
              "precision": 2
            },
            {
              "key": "average",
              "label": "Avg",
              "direction": "max",
              "precision": 2
            }
          ],
          "rows": [
            {
              "method": "UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                73.8,
                82.4,
                88.65,
                81.62
              ],
              "display": [
                "73.80",
                "82.40",
                "88.65",
                "81.62"
              ],
              "reference": 35
            },
            {
              "method": "Swin-UNETR",
              "group": "From Scratch",
              "ours": false,
              "values": [
                77.01,
                86.62,
                88.32,
                83.98
              ],
              "display": [
                "77.01",
                "86.62",
                "88.32",
                "83.98"
              ],
              "reference": 61
            },
            {
              "method": "Swin-UNETR",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                77.64,
                87.33,
                89.42,
                84.8
              ],
              "display": [
                "77.64",
                "87.33",
                "89.42",
                "84.80"
              ],
              "reference": 61
            },
            {
              "method": "SwinMM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                81.49,
                91.27,
                92.23,
                88.33
              ],
              "display": [
                "81.49",
                "91.27",
                "92.23",
                "88.33"
              ],
              "reference": 65
            },
            {
              "method": "GVSL",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                86.16,
                91.08,
                93.26,
                90.17
              ],
              "display": [
                "86.16",
                "91.08",
                "93.26",
                "90.17"
              ],
              "reference": 24
            },
            {
              "method": "VoCo",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                86.85,
                91.86,
                93.45,
                90.72
              ],
              "display": [
                "86.85",
                "91.86",
                "93.45",
                "90.72"
              ],
              "reference": 8
            },
            {
              "method": "GL-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                80.63,
                88.62,
                92.13,
                87.13
              ],
              "display": [
                "80.63",
                "88.62",
                "92.13",
                "87.13"
              ],
              "reference": 47
            },
            {
              "method": "MIM",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                82.57,
                89.74,
                92.75,
                88.35
              ],
              "display": [
                "82.57",
                "89.74",
                "92.75",
                "88.35"
              ],
              "reference": 25
            },
            {
              "method": "Hi-End-MAE",
              "group": "Medical Image SSL",
              "ours": false,
              "values": [
                78.76,
                88.15,
                92.59,
                86.5
              ],
              "display": [
                "78.76",
                "88.15",
                "92.59",
                "86.50"
              ],
              "reference": 14
            },
            {
              "method": "MeDUET†",
              "group": "MeDUET",
              "ours": true,
              "values": [
                88.06,
                90.93,
                93.12,
                90.7
              ],
              "display": [
                "88.06",
                "90.93",
                "93.12",
                "90.70"
              ]
            },
            {
              "method": "MeDUET‡",
              "group": "MeDUET",
              "ours": true,
              "values": [
                88.68,
                91.79,
                93.59,
                91.35
              ],
              "display": [
                "88.68",
                "91.79",
                "93.59",
                "91.35"
              ]
            }
          ],
          "notes": [
            "† Without style augmentation. ‡ With learned-style augmentation.",
            "Columns show labeled training-data budgets; Avg is the mean over the three reported budgets."
          ]
        }
      ]
    }
  ]
};

