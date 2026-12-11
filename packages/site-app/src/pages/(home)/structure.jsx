import Footer_kbgakgyt from '../../global/components/Footer_kbgakgyt'
import Header_mb7ogqqn from '../../global/components/Header_mb7ogqqn'
import StaySafeAntifraudApp from '@site/site-code/StaySafeAntifraudApp'
import { Page } from '@wix/origami-system-components/Page'
import { Section } from '@wix/origami-system-components/Section'
import { BoxContainer } from '@origami-wrappers/wixEditorElements/boxcontainer'
import { Button } from '@origami-wrappers/wixEditorElements/button'
import { Image } from '@origami-wrappers/wixEditorElements/image'
import { Line } from '@origami-wrappers/wixEditorElements/line'
import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'
import { media } from '@wix/sdk'
import { svg } from '@wix/origami-runtime'

export const Structure = () => (
    <Page
        id="c1dmp"
        className="c1dmp"
        data={{
            type: 'Page',
            id: 'c1dmp',
            title: 'Главная',
            hideTitle: true,
            icon: '',
            descriptionSEO: '',
            metaKeywordsSEO: '',
            pageTitleSEO: '',
            hidePage: false,
            underConstruction: false,
            tpaApplicationId: 0,
            pageSecurity: { requireLogin: false },
            pageBackgrounds: {
                desktop: {
                    custom: true,
                    ref: {
                        type: 'BackgroundMedia',
                        color: '{color_11}',
                        alignType: 'top',
                        fittingType: 'fill',
                        scrollType: 'fixed',
                    },
                    isPreset: true,
                },
                mobile: {
                    custom: true,
                    ref: {
                        type: 'BackgroundMedia',
                        color: '{color_11}',
                        alignType: 'top',
                        fittingType: 'fill',
                        scrollType: 'fixed',
                        colorOverlay: '',
                        colorOverlayOpacity: 0,
                    },
                    isPreset: true,
                    mediaSizing: 'viewport',
                },
            },
            translationData: { uriSEOTranslated: false },
            ignoreBottomBottomAnchors: true,
            ogImage: '',
            advancedSeoData:
                '{"tags":[{"type":"title","children":"Stay Safe | Антифрод-помощник для безопасных покупок","custom":false,"disabled":false},{"type":"meta","props":{"name":"description","content":"Stay Safe — бесплатный антифрод-помощник для покупателей. Проверка ссылок, приложений, аккаунтов, сообщений и отзывов, расчет рейтинга продавцов."},"children":"","custom":false,"disabled":false}]}',
        }}
        header={<Header_mb7ogqqn id="comp-mb7ogqrp" className="comp-mb7ogqrp" />}
        footer={<Footer_kbgakgyt id="comp-kbgakxmn" className="comp-kbgakxmn" />}
        backgroundLayer={[<Background id="comp-mw4uxht41" className="comp-mw4uxht41" />]}
    >
        {/** @name "Hero & Interactive Suite" */}
        <Section id="comp-mw4uxhsv" className="comp-mw4uxhsv">
            <InternalContainer
                id="comp-mw4uxhsv1"
                className="comp-mw4uxhsv1"
                backgroundLayer={[<Background id="comp-mw4uxhsz" className="comp-mw4uxhsz" />]}
            >
                <StaySafeAntifraudApp
                    id="comp-mxhuck2t"
                    className="comp-mxhuck2t"
                    description={
                        'Доверие начинается с проверки. Защитите себя от мошенников — в интернете и при покупках рядом с домом.'
                    }
                    ctaLabel={'Start for FREE'}
                    eyebrow={'НЕ ДАЙТЕ ОБМАНУ ШАНСА'}
                    isOpen={false}
                    dashboardTitle={'Проверьте, прежде чем доверять.'}
                    title={'Stay Safe'}
                    privacyLabel={'Без отправки данных · Без перехода по ссылкам · Бесплатно'}
                />
            </InternalContainer>
        </Section>
        {/** @name "Verification Logic & Methodology" */}
        <Section id="comp-mxhubztsktlo" className="comp-mxhubztsktlo">
            <InternalContainer
                id="comp-mxhuc17fs8pb"
                className="comp-mxhuc17fs8pb"
                backgroundLayer={[
                    <Background
                        id="comp-mxhuc17is8pb"
                        className="comp-mxhuc17is8pb"
                        isDecorative={true}
                        fittingType={'fill'}
                    />,
                ]}
            >
                <BoxContainer
                    id="comp-mxhud6q7"
                    className="comp-mxhud6q7"
                    children={
                        <InternalContainer
                            id="comp-mxhud6qf5ma5"
                            className="comp-mxhud6qf5ma5"
                            backgroundLayer={[<Background id="comp-mxhud7b0" className="comp-mxhud7b0" />]}
                        >
                            <WRichText
                                id="comp-mxhud6wh"
                                className="comp-mxhud6wh"
                                richText={{ id: 'dataItem-mxhudggb5ma5', html: '<p>✱</p>' }}
                            />
                            <WRichText
                                id="comp-mxhud73r"
                                className="comp-mxhud73r"
                                richText={{ id: 'dataItem-mxhudghh5ma5', html: '<h2>Анализ угроз</h2>' }}
                            />
                            <WRichText
                                id="comp-mxhud76a"
                                className="comp-mxhud76a"
                                richText={{
                                    id: 'dataItem-mxhudgho15ma5',
                                    html: '<p>Многоуровневый аудит цифровой среды на основе математической модели доверия и локального инспектора сетевых пакетов.</p>',
                                }}
                            />
                            <Image
                                id="comp-mxhud791"
                                className="comp-mxhud791"
                                decorative={true}
                                displayMode={'fill'}
                                image={{
                                    name: 'ai-generated-IMAGE.png',
                                    uri: '3e22f1_e48310062f8b44318e2ceda60364b3c5~mv2.png',
                                    height: 1536,
                                    width: 2048,
                                    url: media.getCroppedImageUrl(
                                        'wix:image://v1/3e22f1_e48310062f8b44318e2ceda60364b3c5~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=1536',
                                        0,
                                        0,
                                        0,
                                        0,
                                        2048,
                                        1536,
                                        { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                                    ),
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <Line id="comp-mxhud7cz" className="comp-mxhud7cz" />
                <Line id="comp-mxhud7g0" className="comp-mxhud7g0" />
                <Button
                    id="comp-mxhuda4h"
                    className="comp-mxhuda4h"
                    label={'Подробнее'}
                    elementProps={{
                        animatedIcon: {
                            svg: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                            svgLastStaticSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_d825da413852450493658d03d802eba3.svg').url,
                                '11062b_d825da413852450493658d03d802eba3.svg'
                            ),
                            duration: 0.2,
                            svgLastAnimatedSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                        },
                    }}
                />
                <Line id="comp-mxhud7l8" className="comp-mxhud7l8" />
                <Line id="comp-mxhud7o2" className="comp-mxhud7o2" />
                <BoxContainer
                    id="comp-mxhud7tr"
                    className="comp-mxhud7tr"
                    children={
                        <InternalContainer
                            id="comp-mxhud7tw5ma5"
                            className="comp-mxhud7tw5ma5"
                            backgroundLayer={[<Background id="comp-mxhud88j" className="comp-mxhud88j" />]}
                        >
                            <BoxContainer
                                id="comp-mxhud7wh"
                                className="comp-mxhud7wh"
                                children={
                                    <InternalContainer
                                        id="comp-mxhud7wm5ma5"
                                        className="comp-mxhud7wm5ma5"
                                        backgroundLayer={[<Background id="comp-mxhud827" className="comp-mxhud827" />]}
                                    >
                                        <WRichText
                                            id="comp-mxhud7zo"
                                            className="comp-mxhud7zo"
                                            richText={{ id: 'dataItem-mxhudgig15ma5', html: '<p>1</p>' }}
                                        />
                                    </InternalContainer>
                                }
                            />
                            <WRichText
                                id="comp-mxhud83u"
                                className="comp-mxhud83u"
                                richText={{ id: 'dataItem-mxhudgip15ma5', html: '<h3>Эвристика доменов</h3>' }}
                            />
                            <WRichText
                                id="comp-mxhud85z"
                                className="comp-mxhud85z"
                                richText={{
                                    id: 'dataItem-mxhudgix15ma5',
                                    html: '<p>Глубокий анализ возраста адреса, энтропии символов и SSL-сертификатов для мгновенного выявления спуфинга.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <BoxContainer
                    id="comp-mxhud8a0"
                    className="comp-mxhud8a0"
                    children={
                        <InternalContainer
                            id="comp-mxhud8a55ma5"
                            className="comp-mxhud8a55ma5"
                            backgroundLayer={[<Background id="comp-mxhud8np" className="comp-mxhud8np" />]}
                        >
                            <BoxContainer
                                id="comp-mxhud8ck"
                                className="comp-mxhud8ck"
                                children={
                                    <InternalContainer
                                        id="comp-mxhud8co5ma5"
                                        className="comp-mxhud8co5ma5"
                                        backgroundLayer={[<Background id="comp-mxhud8hv" className="comp-mxhud8hv" />]}
                                    >
                                        <WRichText
                                            id="comp-mxhud8fa"
                                            className="comp-mxhud8fa"
                                            richText={{ id: 'dataItem-mxhudgj515ma5', html: '<p>2</p>' }}
                                        />
                                    </InternalContainer>
                                }
                            />
                            <WRichText
                                id="comp-mxhud8jh"
                                className="comp-mxhud8jh"
                                richText={{ id: 'dataItem-mxhudgje15ma5', html: '<h3>Валидация брендов</h3>' }}
                            />
                            <WRichText
                                id="comp-mxhud8lk"
                                className="comp-mxhud8lk"
                                richText={{
                                    id: 'dataItem-mxhudgjo15ma5',
                                    html: '<p>Сверка с реестрами официальных ресурсов банков и сервисов для защиты от тайпсквоттинга и подделок.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <Line id="comp-mxhud8tg" className="comp-mxhud8tg" />
                <Line id="comp-mxhud96v" className="comp-mxhud96v" />
                <BoxContainer
                    id="comp-mxhud993"
                    className="comp-mxhud993"
                    children={
                        <InternalContainer
                            id="comp-mxhud9975ma5"
                            className="comp-mxhud9975ma5"
                            backgroundLayer={[<Background id="comp-mxhud9n4" className="comp-mxhud9n4" />]}
                        >
                            <BoxContainer
                                id="comp-mxhud9bl"
                                className="comp-mxhud9bl"
                                children={
                                    <InternalContainer
                                        id="comp-mxhud9bq5ma5"
                                        className="comp-mxhud9bq5ma5"
                                        backgroundLayer={[<Background id="comp-mxhud9h4" className="comp-mxhud9h4" />]}
                                    >
                                        <WRichText
                                            id="comp-mxhud9eg"
                                            className="comp-mxhud9eg"
                                            richText={{ id: 'dataItem-mxhudgjx15ma5', html: '<p>3</p>' }}
                                        />
                                    </InternalContainer>
                                }
                            />
                            <WRichText
                                id="comp-mxhud9iq"
                                className="comp-mxhud9iq"
                                richText={{ id: 'dataItem-mxhudgk515ma5', html: '<h3>Аудит разрешений</h3>' }}
                            />
                            <WRichText
                                id="comp-mxhud9ks"
                                className="comp-mxhud9ks"
                                richText={{
                                    id: 'dataItem-mxhudgkd15ma5',
                                    html: '<p>Проверка избыточных прав мобильных приложений и выявление скрытых векторов утечки данных.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <BoxContainer
                    id="comp-mxhud9oy"
                    className="comp-mxhud9oy"
                    children={
                        <InternalContainer
                            id="comp-mxhud9p35ma5"
                            className="comp-mxhud9p35ma5"
                            backgroundLayer={[<Background id="comp-mxhuda2q" className="comp-mxhuda2q" />]}
                        >
                            <BoxContainer
                                id="comp-mxhud9rk"
                                className="comp-mxhud9rk"
                                children={
                                    <InternalContainer
                                        id="comp-mxhud9rp5ma5"
                                        className="comp-mxhud9rp5ma5"
                                        backgroundLayer={[<Background id="comp-mxhud9ws" className="comp-mxhud9ws" />]}
                                    >
                                        <WRichText
                                            id="comp-mxhud9uc"
                                            className="comp-mxhud9uc"
                                            richText={{ id: 'dataItem-mxhudgkl15ma5', html: '<p>4</p>' }}
                                        />
                                    </InternalContainer>
                                }
                            />
                            <WRichText
                                id="comp-mxhud9yd"
                                className="comp-mxhud9yd"
                                richText={{ id: 'dataItem-mxhudgku15ma5', html: '<h3>Индекс доверия</h3>' }}
                            />
                            <WRichText
                                id="comp-mxhuda0e"
                                className="comp-mxhuda0e"
                                richText={{
                                    id: 'dataItem-mxhudgl215ma5',
                                    html: '<p>Расчет итогового скоринга безопасности по байесовской модели вероятности мошеннических действий.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
            </InternalContainer>
        </Section>
        {/** @name "Trust Statuses & Risk Criteria" */}
        <Section id="comp-mxhubzts1ktlo" className="comp-mxhubzts1ktlo">
            <InternalContainer
                id="comp-mxhuc187s8pb"
                className="comp-mxhuc187s8pb"
                backgroundLayer={[<Background id="comp-mxhuc189s8pb" className="comp-mxhuc189s8pb" />]}
            >
                <WRichText
                    id="comp-mxhudpz7"
                    className="comp-mxhudpz7"
                    richText={{ id: 'dataItem-mxhudwm015ma5', html: '<h2>Шкала риска</h2>' }}
                />
                <Button
                    id="comp-mxhudrri"
                    className="comp-mxhudrri"
                    label={'Проверить'}
                    elementProps={{
                        animatedIcon: {
                            svg: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                            svgLastStaticSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_d825da413852450493658d03d802eba3.svg').url,
                                '11062b_d825da413852450493658d03d802eba3.svg'
                            ),
                            duration: 0.2,
                            svgLastAnimatedSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                        },
                    }}
                />
                <BoxContainer
                    id="comp-mxhudq3c"
                    className="comp-mxhudq3c"
                    children={
                        <InternalContainer
                            id="comp-mxhudq3g5ma5"
                            className="comp-mxhudq3g5ma5"
                            backgroundLayer={[<Background id="comp-mxhudqh5" className="comp-mxhudqh5" />]}
                        >
                            <Image
                                id="comp-mxhudqfl"
                                className="comp-mxhudqfl"
                                displayMode={'fill'}
                                image={{
                                    name: 'ai-generated-IMAGE.png',
                                    uri: '3e22f1_c2db96d91b69463c8592b28657209077~mv2.png',
                                    height: 2048,
                                    width: 2048,
                                    url: media.getCroppedImageUrl(
                                        'wix:image://v1/3e22f1_c2db96d91b69463c8592b28657209077~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=2048',
                                        0,
                                        0,
                                        0,
                                        0,
                                        2048,
                                        2048,
                                        { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                                    ),
                                }}
                            />
                            <WRichText
                                id="comp-mxhudq8p"
                                className="comp-mxhudq8p"
                                richText={{ id: 'dataItem-mxhudwm615ma5', html: '<h3>0–20: Безопасно</h3>' }}
                            />
                            <Line id="comp-mxhudqaq" className="comp-mxhudqaq" />
                            <WRichText
                                id="comp-mxhudqdl"
                                className="comp-mxhudqdl"
                                richText={{
                                    id: 'dataItem-mxhudwme15ma5',
                                    html: '<p>Цифровой след чист. Полное соответствие протоколам защиты.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <BoxContainer
                    id="comp-mxhudqig"
                    className="comp-mxhudqig"
                    children={
                        <InternalContainer
                            id="comp-mxhudqik5ma5"
                            className="comp-mxhudqik5ma5"
                            backgroundLayer={[<Background id="comp-mxhudqw9" className="comp-mxhudqw9" />]}
                        >
                            <Image
                                id="comp-mxhudqul"
                                className="comp-mxhudqul"
                                displayMode={'fill'}
                                image={{
                                    name: 'ai-generated-IMAGE.png',
                                    uri: '3e22f1_24c520ce4bf94067b316068cf35edbea~mv2.png',
                                    height: 2048,
                                    width: 2048,
                                    url: media.getCroppedImageUrl(
                                        'wix:image://v1/3e22f1_24c520ce4bf94067b316068cf35edbea~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=2048',
                                        0,
                                        0,
                                        0,
                                        0,
                                        2048,
                                        2048,
                                        { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                                    ),
                                }}
                            />
                            <WRichText
                                id="comp-mxhudqnh"
                                className="comp-mxhudqnh"
                                richText={{ id: 'dataItem-mxhudwmt15ma5', html: '<h3>21–50: Внимание</h3>' }}
                            />
                            <Line id="comp-mxhudqpn" className="comp-mxhudqpn" />
                            <WRichText
                                id="comp-mxhudqsh"
                                className="comp-mxhudqsh"
                                richText={{
                                    id: 'dataItem-mxhudwn15ma5',
                                    html: '<p>Обнаружены незначительные аномалии конфигурации и домена.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <BoxContainer
                    id="comp-mxhudqxt"
                    className="comp-mxhudqxt"
                    children={
                        <InternalContainer
                            id="comp-mxhudqxx5ma5"
                            className="comp-mxhudqxx5ma5"
                            backgroundLayer={[<Background id="comp-mxhudrbb" className="comp-mxhudrbb" />]}
                        >
                            <Image
                                id="comp-mxhudr9w"
                                className="comp-mxhudr9w"
                                displayMode={'fill'}
                                image={{
                                    name: 'ai-generated-IMAGE.png',
                                    uri: '3e22f1_d7afef207f0b4bdc9b616cef86f74c0c~mv2.png',
                                    height: 2048,
                                    width: 2048,
                                    url: media.getCroppedImageUrl(
                                        'wix:image://v1/3e22f1_d7afef207f0b4bdc9b616cef86f74c0c~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=2048',
                                        0,
                                        0,
                                        0,
                                        0,
                                        2048,
                                        2048,
                                        { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                                    ),
                                }}
                            />
                            <WRichText
                                id="comp-mxhudr30"
                                className="comp-mxhudr30"
                                richText={{ id: 'dataItem-mxhudwng5ma5', html: '<h3>51–80: Высокий риск</h3>' }}
                            />
                            <Line id="comp-mxhudr54" className="comp-mxhudr54" />
                            <WRichText
                                id="comp-mxhudr81"
                                className="comp-mxhudr81"
                                richText={{
                                    id: 'dataItem-mxhudwno5ma5',
                                    html: '<p>Признаки фишинга и поддельных SSL-сертификатов на ресурсе.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
                <BoxContainer
                    id="comp-mxhudrcj"
                    className="comp-mxhudrcj"
                    children={
                        <InternalContainer
                            id="comp-mxhudrcn5ma5"
                            className="comp-mxhudrcn5ma5"
                            backgroundLayer={[<Background id="comp-mxhudrq8" className="comp-mxhudrq8" />]}
                        >
                            <Image
                                id="comp-mxhudrow"
                                className="comp-mxhudrow"
                                displayMode={'fill'}
                                image={{
                                    name: 'ai-generated-IMAGE.png',
                                    uri: '3e22f1_1fcc31c8d02a44958f1ffbba3b240be6~mv2.png',
                                    height: 2048,
                                    width: 2048,
                                    url: media.getCroppedImageUrl(
                                        'wix:image://v1/3e22f1_1fcc31c8d02a44958f1ffbba3b240be6~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=2048',
                                        0,
                                        0,
                                        0,
                                        0,
                                        2048,
                                        2048,
                                        { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                                    ),
                                }}
                            />
                            <WRichText
                                id="comp-mxhudrhm"
                                className="comp-mxhudrhm"
                                richText={{ id: 'dataItem-mxhudwo215ma5', html: '<h3>81–100: Угроза</h3>' }}
                            />
                            <Line id="comp-mxhudrju" className="comp-mxhudrju" />
                            <WRichText
                                id="comp-mxhudrmv"
                                className="comp-mxhudrmv"
                                richText={{
                                    id: 'dataItem-mxhudwoa15ma5',
                                    html: '<p>Подтвержденный вредоносный код и активная угроза кражи данных.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
            </InternalContainer>
        </Section>
        {/** @name "User Testimonials & Stories" */}
        <Section id="comp-mxhubzts2ktlo" className="comp-mxhubzts2ktlo">
            <InternalContainer
                id="comp-mxhuc18ss8pb"
                className="comp-mxhuc18ss8pb"
                backgroundLayer={[<Background id="comp-mxhuc18vs8pb" className="comp-mxhuc18vs8pb" />]}
            >
                <WRichText
                    id="comp-mxhue21f"
                    className="comp-mxhue21f"
                    richText={{ id: 'dataItem-mxhue3v715ma5', html: '<p>✱</p>' }}
                />
                <WRichText
                    id="comp-mxhue239"
                    className="comp-mxhue239"
                    richText={{ id: 'dataItem-mxhue3vg15ma5', html: '<h2>Истории защиты и реальный опыт</h2>' }}
                />
                <WRichText
                    id="comp-mxhue27c"
                    className="comp-mxhue27c"
                    richText={{
                        id: 'dataItem-mxhue3vo5ma5',
                        html: '<p>Покупатели маркетплейсов вовремя распознали поддельные ссылки и сохранили платежные данные благодаря превентивному анализу угроз.</p>',
                    }}
                />
                <WRichText
                    id="comp-mxhue29c"
                    className="comp-mxhue29c"
                    richText={{
                        id: 'dataItem-mxhue3vv15ma5',
                        html: '<p>Наши алгоритмы верифицируют благонадежность продавцов и защищают баланс пользователей до момента совершения небезопасной транзакции.</p>',
                    }}
                />
                <Image
                    id="comp-mxhue2bh"
                    className="comp-mxhue2bh"
                    displayMode={'fill'}
                    image={{
                        name: 'ai-generated-IMAGE.png',
                        uri: '3e22f1_dcb3c9c927f74746b8f02fb639cf426b~mv2.png',
                        height: 1152,
                        width: 2048,
                        url: media.getCroppedImageUrl(
                            'wix:image://v1/3e22f1_dcb3c9c927f74746b8f02fb639cf426b~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=1152',
                            0,
                            0,
                            0,
                            0,
                            2048,
                            1152,
                            { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                        ),
                    }}
                />
                <Button
                    id="comp-mxhue2cq"
                    className="comp-mxhue2cq"
                    label={'Все отзывы'}
                    elementProps={{
                        animatedIcon: {
                            svg: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                            svgLastStaticSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_d825da413852450493658d03d802eba3.svg').url,
                                '11062b_d825da413852450493658d03d802eba3.svg'
                            ),
                            duration: 0.2,
                            svgLastAnimatedSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                        },
                    }}
                />
            </InternalContainer>
        </Section>
        {/** @name "Transparent Sources & FAQ" */}
        <Section id="comp-mxhubzts3ktlo" className="comp-mxhubzts3ktlo">
            <InternalContainer
                id="comp-mxhuc197s8pb"
                className="comp-mxhuc197s8pb"
                backgroundLayer={[
                    <Background
                        id="comp-mxhuc19as8pb"
                        className="comp-mxhuc19as8pb"
                        isDecorative={true}
                        fittingType={'fill'}
                        qualityPolicy={'highest'}
                        image={{
                            name: 'ai-generated-IMAGE.png',
                            uri: '3e22f1_a3cce6b7c97f4c5fb93ffa74787e4439~mv2.png',
                            height: 2048,
                            width: 2048,
                            url: media.getCroppedImageUrl(
                                'wix:image://v1/3e22f1_a3cce6b7c97f4c5fb93ffa74787e4439~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=2048',
                                0,
                                0,
                                0,
                                0,
                                2048,
                                2048,
                                { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                            ),
                        }}
                    />,
                ]}
            >
                <BoxContainer
                    id="comp-mxhue6fu"
                    className="comp-mxhue6fu"
                    children={
                        <InternalContainer
                            id="comp-mxhue6fz5ma5"
                            className="comp-mxhue6fz5ma5"
                            backgroundLayer={[<Background id="comp-mxhue6zk" className="comp-mxhue6zk" />]}
                        >
                            <WRichText
                                id="comp-mxhue6ms"
                                className="comp-mxhue6ms"
                                richText={{
                                    id: 'dataItem-mxhue8ep15ma5',
                                    html: '<p>Мы используем независимые глобальные реестры и телеметрию угроз: Google Safe Browsing, VirusTotal, Whois и государственные списки блокировок для мгновенного аудита любого подозрительного объекта.</p>',
                                }}
                            />
                            <Image
                                id="comp-mxhue6va"
                                className="comp-mxhue6va"
                                displayMode={'fill'}
                                image={{
                                    name: 'ai-generated-IMAGE.png',
                                    uri: '3e22f1_8c57f011542d450085147111e3addaef~mv2.png',
                                    height: 1152,
                                    width: 2048,
                                    url: media.getCroppedImageUrl(
                                        'wix:image://v1/3e22f1_8c57f011542d450085147111e3addaef~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=1152',
                                        0,
                                        0,
                                        0,
                                        0,
                                        2048,
                                        1152,
                                        { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                                    ),
                                }}
                            />
                            <Button
                                id="comp-mxhue6wk"
                                className="comp-mxhue6wk"
                                label={'База знаний'}
                                elementProps={{
                                    animatedIcon: {
                                        svg: svg(
                                            media.getShapeUrl(
                                                'wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                                            ).url,
                                            '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                                        ),
                                        svgLastStaticSelected: svg(
                                            media.getShapeUrl(
                                                'wix:image://v1/11062b_d825da413852450493658d03d802eba3.svg'
                                            ).url,
                                            '11062b_d825da413852450493658d03d802eba3.svg'
                                        ),
                                        duration: 0.2,
                                        svgLastAnimatedSelected: svg(
                                            media.getShapeUrl(
                                                'wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                                            ).url,
                                            '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                                        ),
                                    },
                                }}
                            />
                            <WRichText
                                id="comp-mxhue6kw"
                                className="comp-mxhue6kw"
                                richText={{ id: 'dataItem-mxhue8ei5ma5', html: '<h2>Базы и FAQ</h2>' }}
                            />
                            <WRichText
                                id="comp-mxhue6r5"
                                className="comp-mxhue6r5"
                                richText={{
                                    id: 'dataItem-mxhue8ew15ma5',
                                    html: '<p>Как работает анализ? Алгоритмы Stay Safe сверяют домены, сигнатуры файлов и реквизиты по 70+ антивирусным движкам, выявляя фишинг и вредоносный код за секунды.</p>',
                                }}
                            />
                            <WRichText
                                id="comp-mxhue6t7"
                                className="comp-mxhue6t7"
                                richText={{
                                    id: 'dataItem-mxhue8f415ma5',
                                    html: '<p>Хранятся ли отчеты? Все проверки анонимны, персональные данные шифруются, а история запросов доступна исключительно в вашем локальном сеансе безопасности.</p>',
                                }}
                            />
                        </InternalContainer>
                    }
                />
            </InternalContainer>
        </Section>
        {/** @name "Emergency Safety Action Guide" */}
        <Section id="comp-mxhubzts4ktlo" className="comp-mxhubzts4ktlo">
            <InternalContainer
                id="comp-mxhuc19ns8pb"
                className="comp-mxhuc19ns8pb"
                backgroundLayer={[<Background id="comp-mxhuc19ts8pb" className="comp-mxhuc19ts8pb" />]}
            >
                <WRichText
                    id="comp-mxhuebfv"
                    className="comp-mxhuebfv"
                    richText={{ id: 'dataItem-mxhuedda5ma5', html: '<p>✱</p>' }}
                />
                <WRichText
                    id="comp-mxhuebhp"
                    className="comp-mxhuebhp"
                    richText={{ id: 'dataItem-mxhuedfd15ma5', html: '<h2>Алгоритм действий при инциденте</h2>' }}
                />
                <WRichText
                    id="comp-mxhueblo"
                    className="comp-mxhueblo"
                    richText={{
                        id: 'dataItem-mxhuedhh15ma5',
                        html: '<p>Немедленно прекратите диалог и заблокируйте карты через банковское приложение или горячую линию банка.</p>',
                    }}
                />
                <WRichText
                    id="comp-mxhuebno"
                    className="comp-mxhuebno"
                    richText={{
                        id: 'dataItem-mxhuedjp5ma5',
                        html: '<p>Сохраните скриншоты переписки, номера телефонов и отправьте инцидент нашим аналитикам для расследования.</p>',
                    }}
                />
                <Image
                    id="comp-mxhuebpu"
                    className="comp-mxhuebpu"
                    displayMode={'fill'}
                    image={{
                        name: 'ai-generated-IMAGE.png',
                        uri: '3e22f1_2dbe6fc11e0148e3a4d53514c965aa35~mv2.png',
                        height: 1152,
                        width: 2048,
                        url: media.getCroppedImageUrl(
                            'wix:image://v1/3e22f1_2dbe6fc11e0148e3a4d53514c965aa35~mv2.png/ai-generated-IMAGE.png#originWidth=2048&originHeight=1152',
                            0,
                            0,
                            0,
                            0,
                            2048,
                            1152,
                            { name: 'ai-generated-IMAGE.png', autoEncode: true, devicePixelRatio: 1 }
                        ),
                    }}
                />
                <Button
                    id="comp-mxhuebr1"
                    className="comp-mxhuebr1"
                    label={'Подать отчет'}
                    elementProps={{
                        animatedIcon: {
                            svg: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                            svgLastStaticSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_d825da413852450493658d03d802eba3.svg').url,
                                '11062b_d825da413852450493658d03d802eba3.svg'
                            ),
                            duration: 0.2,
                            svgLastAnimatedSelected: svg(
                                media.getShapeUrl('wix:image://v1/11062b_2a530a1b1a444e53833d0b5361978b08.svg').url,
                                '11062b_2a530a1b1a444e53833d0b5361978b08.svg'
                            ),
                        },
                    }}
                />
            </InternalContainer>
        </Section>
    </Page>
)
