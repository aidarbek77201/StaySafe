import { Header } from '@wix/origami-system-components/Header'
import { HeaderSection } from '@wix/origami-system-components/HeaderSection'
import { Button } from '@origami-wrappers/wixEditorElements/button'
import { Menu } from '@origami-wrappers/wixEditorElements/menu'
import { SiteLogo } from '@origami-wrappers/wixEditorElements/sitelogo'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'
import { media } from '@wix/sdk'
import { svg } from '@wix/origami-runtime'
import CUSTOM_MAIN_MENU from '../../../global/menus/CUSTOM_MAIN_MENU'

export const Structure = ({ id, className }) => (
    <Header id={id} className={className}>
        {/** @name "Header" */}
        <HeaderSection id="comp-mb7ogqqn" className="comp-mb7ogqqn">
            <InternalContainer
                id="comp-mdr142kt"
                className="comp-mdr142kt"
                backgroundLayer={[<Background id="comp-mlj8v94e" className="comp-mlj8v94e" />]}
            >
                <SiteLogo
                    id="comp-mxhueprv"
                    className="comp-mxhueprv"
                    mediaType={'svg'}
                    a11y={{ ariaLabel: 'Stay Safe - Homepage' }}
                    link={{ target: '_self', href: '/' }}
                />
                <Menu
                    id="comp-mxhuepth"
                    className="comp-mxhuepth"
                    elementProps={{
                        hamburgerMenu: {
                            content: <InternalContainer id="comp-mxhueput5ma5" className="comp-mxhueput5ma5" />,
                            headerContent: <InternalContainer id="comp-mxhueput15ma5" className="comp-mxhueput15ma5" />,
                            elementProps: {
                                hamburgerCloseButton: {
                                    elementProps: {
                                        animatedIcon: {
                                            svg: svg(
                                                media.getShapeUrl('wix:image://v1/7d72932f870a315ce1b030fcc29ba4e5.svg')
                                                    .url,
                                                '7d72932f870a315ce1b030fcc29ba4e5.svg'
                                            ),
                                            svgLastAnimatedSelected: svg(
                                                media.getShapeUrl(
                                                    'wix:image://v1/11062b_702fac46ae484fc083b1aebda93bf545.svg'
                                                ).url,
                                                '11062b_702fac46ae484fc083b1aebda93bf545.svg'
                                            ),
                                            svgLastStaticSelected: svg(
                                                media.getShapeUrl('wix:image://v1/7d72932f870a315ce1b030fcc29ba4e5.svg')
                                                    .url,
                                                '7d72932f870a315ce1b030fcc29ba4e5.svg'
                                            ),
                                        },
                                    },
                                },
                            },
                        },
                        navbar: { items: CUSTOM_MAIN_MENU.items },
                        hamburgerOpenButton: {
                            elementProps: {
                                animatedIcon: {
                                    duration: 0.2,
                                    svg: svg(
                                        media.getShapeUrl('wix:image://v1/11062b_78943faf37cf4962bd9daf2ae6e8460d.svg')
                                            .url,
                                        '11062b_78943faf37cf4962bd9daf2ae6e8460d.svg'
                                    ),
                                    svgCustomAnimationSelected: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_366fa2d88c2d4f00bca188880220525d.svg')
                                            .url,
                                        '82fcd3_366fa2d88c2d4f00bca188880220525d.svg'
                                    ),
                                    svgLastStaticSelected: svg(
                                        media.getShapeUrl('wix:image://v1/11062b_78943faf37cf4962bd9daf2ae6e8460d.svg')
                                            .url,
                                        '11062b_78943faf37cf4962bd9daf2ae6e8460d.svg'
                                    ),
                                    svgLastAnimatedSelected: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_366fa2d88c2d4f00bca188880220525d.svg')
                                            .url,
                                        '82fcd3_366fa2d88c2d4f00bca188880220525d.svg'
                                    ),
                                    svgCustomAnimationStart: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_721d0e93e6824fe1a0ecc922c651afc4.svg')
                                            .url,
                                        '82fcd3_721d0e93e6824fe1a0ecc922c651afc4.svg'
                                    ),
                                    svgCustomAnimationEnd: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_440e71671a8d42c0b224f11e366d98c0.svg')
                                            .url,
                                        '82fcd3_440e71671a8d42c0b224f11e366d98c0.svg'
                                    ),
                                },
                            },
                        },
                    }}
                />
                <Button
                    id="comp-mxhueqgm"
                    className="comp-mxhueqgm"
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
            </InternalContainer>
        </HeaderSection>
    </Header>
)
