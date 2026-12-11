import { Footer } from '@wix/origami-system-components/Footer'
import { FooterSection } from '@wix/origami-system-components/FooterSection'
import { Line } from '@origami-wrappers/wixEditorElements/line'
import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'

export const Structure = ({ id, className }) => (
    <Footer id={id} className={className}>
        <FooterSection id="comp-kbgakgyt" className="comp-kbgakgyt">
            <InternalContainer
                id="comp-mdr13kdg"
                className="comp-mdr13kdg"
                backgroundLayer={[
                    <Background
                        id="comp-mdr17w8k"
                        className="comp-mdr17w8k"
                        fittingType={'fill'}
                        qualityPolicy={'proportional'}
                    />,
                ]}
            >
                <WRichText
                    id="comp-mxhuew12"
                    className="comp-mxhuew12"
                    richText={{ id: 'dataItem-mxhuf0x315ma5', html: '<p>●</p>' }}
                />
                <WRichText
                    id="comp-mxhuew48"
                    className="comp-mxhuew48"
                    richText={{ id: 'dataItem-mxhuf0xc15ma5', html: '<p>STAY SAFE LABS</p>' }}
                />
                <WRichText
                    id="comp-mxhuew77"
                    className="comp-mxhuew77"
                    richText={{
                        id: 'dataItem-mxhuf0xj15ma5',
                        html: '<p>Независимая лаборатория кибербезопасности и локальной защиты цифрового пространства пользователей.</p>',
                    }}
                />
                <WRichText
                    id="comp-mxhuewe3"
                    className="comp-mxhuewe3"
                    richText={{ id: 'dataItem-mxhuf0xr15ma5', html: '<p>ПРИНЦИПЫ ПРИВАТНОСТИ</p>' }}
                />
                <WRichText
                    id="comp-mxhuewgs"
                    className="comp-mxhuewgs"
                    richText={{
                        id: 'dataItem-mxhuf0xy15ma5',
                        html: '<p>Все проверки исполняются локально на стороне клиента в браузере. Ваши персональные данные, логи и переписки не передаются третьим лицам.</p>',
                    }}
                />
                <WRichText
                    id="comp-mxhuewng"
                    className="comp-mxhuewng"
                    richText={{ id: 'dataItem-mxhuf0y515ma5', html: '<p>СЛУЖБА ПОДДЕРЖКИ</p>' }}
                />
                <WRichText
                    id="comp-mxhuewqf"
                    className="comp-mxhuewqf"
                    richText={{ id: 'dataItem-mxhuf0yd15ma5', html: '<p>support@staysafe.app</p>' }}
                />
                <WRichText
                    id="comp-mxhuewta"
                    className="comp-mxhuewta"
                    richText={{
                        id: 'dataItem-mxhuf0yl15ma5',
                        html: '<p>Обработка инцидентов и консультации по угрозам 24/7</p>',
                    }}
                />
                <Line id="comp-mxhueww2" className="comp-mxhueww2" />
                <WRichText
                    id="comp-mxhuex2x"
                    className="comp-mxhuex2x"
                    richText={{
                        id: 'dataItem-mxhuf0yt5ma5',
                        html: '<p>© 2025 Stay Safe Lab. Все права защищены. Безопасность в цифровой среде.</p>',
                    }}
                />
                <WRichText
                    id="comp-mxhuex93"
                    className="comp-mxhuex93"
                    richText={{ id: 'dataItem-mxhuf0z115ma5', html: '<p>●</p>' }}
                />
                <WRichText
                    id="comp-mxhuexbx"
                    className="comp-mxhuexbx"
                    richText={{ id: 'dataItem-mxhuf0z915ma5', html: '<p>Антифрод-модули активны</p>' }}
                />
            </InternalContainer>
        </FooterSection>
    </Footer>
)
