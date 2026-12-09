import {useTranslation} from 'react-i18next'

import speakerAgentMode from '../fixtures/speaker-agent-mode.png'
import speakerSupplyChain from '../fixtures/speaker-supply-chain.png'
import wallpaperCopilot from '../fixtures/wallpaper-copilot.png'

export type RelatedEvent = {
  title: string
  href: string
  /** Localized segments such as date, time and location or format. */
  metadata: string[]
  description: string
  image: string
}

/** Example "Explore other events" cards. Replace them with the events related to the current page. */
export function useSampleRelatedEvents(): RelatedEvent[] {
  const {t} = useTranslation('GitHubResourcesEvents')
  const base = {
    description: t('eventDescription'),
    href: 'https://github.com/events',
  }

  return [
    {
      ...base,
      title: t('copilotWorkshopTitle'),
      metadata: [t('eventDate'), t('eventTime'), t('eventLocation')],
      image: wallpaperCopilot,
    },
    {
      ...base,
      title: t('copilotAgentModeTitle'),
      metadata: [t('eventDate'), t('eventTime'), t('webinar')],
      image: speakerAgentMode,
    },
    {
      ...base,
      title: t('supplyChainTitle'),
      metadata: [t('eventDate'), t('eventTime'), t('eventLocationLondon')],
      image: speakerSupplyChain,
    },
  ]
}
