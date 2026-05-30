import SplitScreen from '../components/SplitScreen'
import Faq from './Faq'
import Form from './Form'
import './Help.css'

export default function Help() {
  return (
    <div className="help-page">
      <h1 className="help-page__title">Pomoc</h1>
      <SplitScreen
        left={<Faq />}
        right={<Form />}
        leftWidth={55}
        direction="horizontal"
      />
    </div>
  )
}
