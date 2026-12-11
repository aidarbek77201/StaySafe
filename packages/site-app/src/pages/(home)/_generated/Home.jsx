import '@origami-wrappers/wixEditorElements/boxcontainer/css'
import '@origami-wrappers/wixEditorElements/button/css'
import '@origami-wrappers/wixEditorElements/image/css'
import '@origami-wrappers/wixEditorElements/line/css'
import '@origami-wrappers/wixEditorElements/wrichtext/css'
import '@origami-wrappers/wixSystemElements/background/css'
import { Structure } from '../structure.jsx'
import { registerServicesConfigs } from '@wix/origami-services'
import servicesConfigs from '../servicesConfigs/index'
import './Home.css'

registerServicesConfigs(servicesConfigs)

export default function Home() {
    return <Structure />
}
