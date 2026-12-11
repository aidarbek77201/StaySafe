/**
 * THIS FILE IS AUTO-GENERATED — DO NOT EDIT.
 * It contains the `editorElement` portion of the manifest, automatically derived from your component's
 * source code, prop types, and CSS rules.
 * Update your source code and run `npx wix build && npx wix generate manifest` to regenerate it.
 * If you need to override specific manifest values (sizing, layout, etc.),
 * you can do so in stay-safe-antifraud-app.extension.ts.
 */

import type { EditorElement } from '@wix/react-component-schema';

export const editorElement = {
  "selector": ".stay-safe-antifraud-app",
  "displayName": "Stay Safe Antifraud App",
  "data": {
    "isOpen": {
      "displayName": "Is Open",
      "dataType": "booleanValue"
    },
    "title": {
      "displayName": "Title",
      "dataType": "text",
      "text": {}
    },
    "description": {
      "displayName": "Description",
      "dataType": "text",
      "text": {}
    },
    "ctaLabel": {
      "displayName": "Cta Label",
      "dataType": "text",
      "text": {}
    },
    "eyebrow": {
      "displayName": "Eyebrow",
      "dataType": "text",
      "text": {}
    },
    "dashboardTitle": {
      "displayName": "Dashboard Title",
      "dataType": "text",
      "text": {}
    },
    "privacyLabel": {
      "displayName": "Privacy Label",
      "dataType": "text",
      "text": {}
    },
    "onClick": {
      "displayName": "On Click",
      "dataType": "function",
      "function": {
        "parameters": [
          {
            "domEvent": "POINTER"
          }
        ]
      }
    },
    "onMouseIn": {
      "displayName": "On Mouse In",
      "dataType": "function",
      "function": {
        "parameters": [
          {
            "domEvent": "POINTER"
          }
        ]
      }
    },
    "onMouseOut": {
      "displayName": "On Mouse Out",
      "dataType": "function",
      "function": {
        "parameters": [
          {
            "domEvent": "POINTER"
          }
        ]
      }
    },
    "onFocus": {
      "displayName": "On Focus",
      "dataType": "function",
      "function": {
        "parameters": [
          {
            "domEvent": "FOCUS"
          }
        ]
      }
    },
    "onBlur": {
      "displayName": "On Blur",
      "dataType": "function",
      "function": {
        "parameters": [
          {
            "domEvent": "FOCUS"
          }
        ]
      }
    },
    "direction": {
      "displayName": "Direction",
      "dataType": "direction"
    }
  },
  "elements": {
    "staySafeAntifraudAppEyebrow": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".stay-safe-antifraud-app-eyebrow",
        "displayName": "Eyebrow",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "var(--wst-paragraph-2-font)"
          },
          "lineHeight": {},
          "letterSpacing": {
            "defaultValue": "3px"
          },
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#65e7cc"
          },
          "marginTop": {
            "defaultValue": "0"
          },
          "marginBottom": {
            "defaultValue": "18px"
          },
          "marginInlineStart": {
            "defaultValue": "0"
          },
          "marginInlineEnd": {
            "defaultValue": "0"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "block"
              ]
            }
          }
        }
      }
    },
    "staySafeAntifraudAppTitle": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".stay-safe-antifraud-app-title",
        "displayName": "Title",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "var(--wst-heading-1-font)"
          },
          "lineHeight": {},
          "letterSpacing": {
            "defaultValue": "var(--wst-heading-1-letter-spacing)"
          },
          "textDecorationLine": {
            "defaultValue": "var(--wst-heading-1-text-decoration)"
          },
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#f0fff9"
          },
          "marginTop": {
            "defaultValue": "0"
          },
          "marginBottom": {
            "defaultValue": "24px"
          },
          "marginInlineStart": {
            "defaultValue": "0"
          },
          "marginInlineEnd": {
            "defaultValue": "0"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "block"
              ]
            }
          }
        }
      }
    },
    "staySafeAntifraudAppDescription": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".stay-safe-antifraud-app-description",
        "displayName": "Description",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "var(--wst-paragraph-1-font)"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#c4d6d5"
          },
          "marginTop": {
            "defaultValue": "0"
          },
          "marginBottom": {
            "defaultValue": "30px"
          },
          "marginInlineStart": {
            "defaultValue": "0"
          },
          "marginInlineEnd": {
            "defaultValue": "0"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "block"
              ]
            }
          }
        }
      }
    },
    "staySafeAntifraudAppCta": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".stay-safe-antifraud-app-cta",
        "displayName": "Cta",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "background": {
            "defaultValue": "#65e7cc",
            "statesDefaultValues": {
              "hover": "#9af9df"
            }
          },
          "borderTop": {
            "defaultValue": "1px solid #65e7cc"
          },
          "borderBottom": {
            "defaultValue": "1px solid #65e7cc"
          },
          "borderInlineStart": {
            "defaultValue": "1px solid #65e7cc"
          },
          "borderInlineEnd": {
            "defaultValue": "1px solid #65e7cc"
          },
          "paddingTop": {
            "defaultValue": "14px"
          },
          "paddingBottom": {
            "defaultValue": "14px"
          },
          "paddingInlineStart": {
            "defaultValue": "26px"
          },
          "paddingInlineEnd": {
            "defaultValue": "26px"
          },
          "borderStartStartRadius": {
            "defaultValue": "14px"
          },
          "borderStartEndRadius": {
            "defaultValue": "14px"
          },
          "borderEndStartRadius": {
            "defaultValue": "14px"
          },
          "borderEndEndRadius": {
            "defaultValue": "14px"
          },
          "boxShadow": {},
          "width": {},
          "height": {},
          "overflow": {},
          "mixBlendMode": {
            "defaultValue": "normal"
          },
          "marginTop": {},
          "marginBottom": {},
          "marginInlineStart": {},
          "marginInlineEnd": {},
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inlineBlock"
              ]
            }
          },
          "font": {
            "defaultValue": "600 16px/1.5 sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#06241d"
          }
        },
        "states": {
          "hover": {
            "displayName": "Hover",
            "className": "stay-safe-antifraud-app-cta--hover",
            "pseudoClass": "hover"
          }
        }
      }
    }
  },
  "cssProperties": {
    "background": {
      "defaultValue": "radial-gradient(ellipse at 75% 15%,#103b3b 0%,#091617 40%,#080e14 80%)"
    },
    "borderTop": {
      "defaultValue": "1px solid #284448"
    },
    "borderBottom": {
      "defaultValue": "1px solid #284448"
    },
    "borderInlineStart": {
      "defaultValue": "1px solid #284448"
    },
    "borderInlineEnd": {
      "defaultValue": "1px solid #284448"
    },
    "paddingTop": {
      "defaultValue": "28px"
    },
    "paddingBottom": {
      "defaultValue": "28px"
    },
    "paddingInlineStart": {
      "defaultValue": "28px"
    },
    "paddingInlineEnd": {
      "defaultValue": "28px"
    },
    "borderStartStartRadius": {
      "defaultValue": "28px"
    },
    "borderStartEndRadius": {
      "defaultValue": "28px"
    },
    "borderEndStartRadius": {
      "defaultValue": "28px"
    },
    "borderEndEndRadius": {
      "defaultValue": "28px"
    },
    "boxShadow": {},
    "overflow": {},
    "mixBlendMode": {
      "defaultValue": "normal"
    },
    "gap": {
      "defaultValue": "0"
    }
  },
  "cssCustomProperties": {},
  "states": {
    "is-open": {
      "displayName": "Is Open",
      "props": {
        "isOpen": true
      }
    }
  }
} as EditorElement;
