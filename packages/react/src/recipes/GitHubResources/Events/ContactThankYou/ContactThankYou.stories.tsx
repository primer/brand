import React from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {Trans, useTranslation} from 'react-i18next'
import {MailIcon, OrganizationIcon} from '@primer/octicons-react'

import {Box, Button, CTABanner, GridlineGroup, Hero, InlineLink, Pillar} from '../../../..'
import {SuccessIcon} from '../../shared/SuccessIcon/SuccessIcon'
import styles from './ContactThankYou.module.css'

const meta = {
  title: 'Recipes/GitHub Resources/Events & Webinars/Contact thank you',
  id: 'recipes-github-resources-contact-thank-you',
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta

export default meta
type Story = StoryObj

type QuestionBubbleIconProps = React.SVGAttributes<SVGElement> & {size?: number}

// The design uses a question-mark speech bubble that Octicons doesn't include.
function QuestionBubbleIcon({size = 32, ...rest}: QuestionBubbleIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      {...rest}
    >
      <path d="M2.66933 22.1147L1.06133 29.7533C1.02687 29.9162 1.03362 30.0852 1.08099 30.2448C1.12836 30.4044 1.21483 30.5497 1.33257 30.6674C1.45031 30.7852 1.59558 30.8716 1.75521 30.919C1.91484 30.9664 2.08377 30.9731 2.24667 30.9387L9.88533 29.3307C13.0123 30.765 16.544 31.0545 19.8629 30.1485C23.1817 29.2425 26.0765 27.1987 28.0409 24.3744C30.0053 21.5501 30.9144 18.1252 30.6092 14.6985C30.304 11.2717 28.8039 8.06135 26.3713 5.62871C23.9386 3.19606 20.7283 1.69597 17.3015 1.39077C13.8748 1.08557 10.4499 1.99467 7.62559 3.9591C4.80131 5.92354 2.75747 8.81828 1.85146 12.1371C0.945457 15.456 1.23496 18.9877 2.66933 22.1147ZM4.69467 22.1973C4.73986 21.9833 4.71363 21.7604 4.62 21.5627L4.488 21.284C3.24847 18.5835 2.99779 15.5331 3.7798 12.6665C4.56182 9.7998 6.32675 7.29931 8.76591 5.60231C11.2051 3.90532 14.1632 3.11985 17.1229 3.38328C20.0826 3.64671 22.8555 4.94228 24.9566 7.04338C27.0577 9.14449 28.3533 11.9174 28.6167 14.8771C28.8802 17.8368 28.0947 20.7949 26.3977 23.2341C24.7007 25.6733 22.2002 27.4382 19.3335 28.2202C16.4669 29.0022 13.4165 28.7515 10.716 27.512L10.4373 27.38C10.2396 27.2864 10.0167 27.2601 9.80267 27.3053L3.33467 28.6653L4.69467 22.1973ZM14.6267 11.02C14.3473 11.212 14.1234 11.4741 13.9773 11.78C13.8534 12.0075 13.646 12.1781 13.3988 12.2557C13.1516 12.3334 12.884 12.312 12.6522 12.1962C12.4204 12.0804 12.2427 11.8792 12.1563 11.6349C12.07 11.3906 12.0818 11.1224 12.1893 10.8867C12.456 10.3507 12.8733 9.78533 13.5187 9.356C14.1693 8.92 14.992 8.66667 16 8.66667C16.8773 8.66667 17.8253 8.92667 18.5787 9.492C18.9987 9.79901 19.3392 10.2019 19.5721 10.6671C19.8049 11.1323 19.9233 11.6465 19.9173 12.1667C19.9173 13.544 19.2333 14.46 18.548 15.12C18.2947 15.364 18.016 15.5973 17.776 15.7973L17.58 15.9613C17.3733 16.1284 17.1795 16.3107 17 16.5067V18.3333C17 18.5985 16.8946 18.8529 16.7071 19.0404C16.5196 19.228 16.2652 19.3333 16 19.3333C15.7348 19.3333 15.4804 19.228 15.2929 19.0404C15.1054 18.8529 15 18.5985 15 18.3333V16.3693C15 16.0533 15.0893 15.6973 15.3293 15.388C15.6227 15.0147 15.9773 14.6987 16.2867 14.436L16.5307 14.232L16.532 14.2307C16.7613 14.04 16.964 13.8707 17.1587 13.6813C17.6493 13.208 17.9173 12.78 17.9173 12.1667C17.9236 11.9569 17.8776 11.7489 17.7836 11.5614C17.6896 11.3738 17.5504 11.2125 17.3787 11.092C17.0213 10.824 16.512 10.6667 16 10.6667C15.3413 10.6667 14.9147 10.828 14.6267 11.02ZM17.3333 22.6667C17.3333 23.0203 17.1929 23.3594 16.9428 23.6095C16.6928 23.8595 16.3536 24 16 24C15.6464 24 15.3072 23.8595 15.0572 23.6095C14.8071 23.3594 14.6667 23.0203 14.6667 22.6667C14.6667 22.313 14.8071 21.9739 15.0572 21.7239C15.3072 21.4738 15.6464 21.3333 16 21.3333C16.3536 21.3333 16.6928 21.4738 16.9428 21.7239C17.1929 21.9739 17.3333 22.313 17.3333 22.6667Z" />
    </svg>
  )
}

// Adapt the example copy and links for the contact form the visitor submitted.
export const Default: Story = {
  render: function ContactThankYou() {
    const {t} = useTranslation('GitHubResourcesContactThankYou')

    const pillars: Array<{
      icon: React.ComponentProps<typeof Pillar.Icon>['icon']
      headingKey: string
      descriptionKey: string
      components: Record<string, React.ReactElement>
    }> = [
      {
        icon: MailIcon,
        headingKey: 'replyHeading',
        descriptionKey: 'replyDescription',
        components: {
          email: <InlineLink href="mailto:enterprise@github.com" />,
        },
      },
      {
        icon: QuestionBubbleIcon,
        headingKey: 'supportHeading',
        descriptionKey: 'supportDescription',
        components: {
          support: <InlineLink href="https://support.github.com" />,
        },
      },
      {
        icon: OrganizationIcon,
        headingKey: 'storiesHeading',
        descriptionKey: 'storiesDescription',
        components: {
          postmates: <InlineLink href="https://github.com/customer-stories/postmates" />,
          spotify: <InlineLink href="https://github.com/customer-stories/spotify" />,
          threeM: <InlineLink href="https://github.com/customer-stories/3m" />,
        },
      },
    ]

    return (
      <Box className={styles.page} backgroundColor="default">
        <main>
          <Box className={styles.heroSurface}>
            <Hero align="center" variant="gridline" className={styles.hero} enableAnimation>
              <Hero.Eyebrow>
                <SuccessIcon />
              </Hero.Eyebrow>
              <Hero.Heading size="2" textWrap="wrap">
                {t('heading')}
              </Hero.Heading>
              <Hero.Description className={styles.confirmation}>{t('description')}</Hero.Description>
            </Hero>
          </Box>

          <Box className={styles.pillarsFrame}>
            <Box className={styles.pillarsContainer}>
              <GridlineGroup outerBorder="inline" fullWidth>
                {pillars.map(pillar => (
                  <GridlineGroup.Item key={pillar.headingKey} span={{xsmall: 12, large: 4}}>
                    <Pillar fullWidth className={styles.pillar}>
                      <Pillar.Icon icon={pillar.icon} className={styles.pillarIcon} />
                      <Pillar.Heading as="h2" className={styles.pillarHeading}>
                        {t(pillar.headingKey)}
                      </Pillar.Heading>
                      <Pillar.Description className={styles.pillarDescription}>
                        <Trans t={t} i18nKey={pillar.descriptionKey} components={pillar.components} />
                      </Pillar.Description>
                    </Pillar>
                  </GridlineGroup.Item>
                ))}
              </GridlineGroup>
            </Box>
          </Box>

          <Box className={styles.cta}>
            <CTABanner align="center" hasGridLines backgroundColor="subtle" className={styles.ctaBanner}>
              <CTABanner.Heading textWrap="wrap">{t('ctaHeading')}</CTABanner.Heading>
              <CTABanner.Description className={styles.ctaDescription}>{t('ctaDescription')}</CTABanner.Description>
              <CTABanner.ButtonGroup>
                <Button as="a" href="#" variant="primary">
                  {t('ctaAction')}
                </Button>
              </CTABanner.ButtonGroup>
            </CTABanner>
          </Box>
        </main>
      </Box>
    )
  },
}
