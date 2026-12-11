import { extensions } from '@wix/custom-extensions'
import { LAYOUT } from '@wix/react-component-schema';
import { withEditorElementDefaults } from '@wix/react-component-utils';
import { editorElement } from './stay-safe-antifraud-app.generated';
import { defaultProps } from './stay-safe-antifraud-app.props';
import componentUrl from './component.tsx?url';
import componentPreviewUrl from './component.preview.tsx?url';

const editorElementWithDefaults = withEditorElementDefaults(
  editorElement,
  defaultProps
);

export default extensions.editorReactComponent({
  id: 'c06ffb62-05e1-49f4-8a16-cd97e48e2494',
  type: 'companionApp.StaySafeAntifraudApp',
  displayName: "StaySafeAntifraudApp",
  description: "Русскоязычный центр защиты от мошенничества с локальными проверками ссылок, сообщений, приложений и продавцов, историей и черновиками жалоб.",
  editorElement: {
    ...editorElementWithDefaults,
      layout: {
        resizeDirection: LAYOUT.RESIZE_DIRECTION.horizontal,
        contentResizeDirection: LAYOUT.CONTENT_RESIZE_DIRECTION.vertical,
      },
  },
  installation: {
    initialSize: {
      width: {
        sizingType: LAYOUT.SIZING_TYPE.pixels,
        pixels: 1200,
      },
      height: {
        sizingType: LAYOUT.SIZING_TYPE.content,
      },
    },
  },
  resources: {
    client: {
      componentUrl,
    },
    editor: {
      componentUrl: componentPreviewUrl,
    },
  },
  createdBy: {
    author: "CODE_GEN",
  },
});
