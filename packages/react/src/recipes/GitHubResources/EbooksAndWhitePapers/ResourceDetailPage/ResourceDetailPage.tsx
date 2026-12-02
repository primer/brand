import React, {useEffect, useId, useRef, useState} from 'react'
import {Trans, useTranslation} from 'react-i18next'
import {ArrowDownIcon, CheckIcon, LinkIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {
  AnimationProvider,
  Box,
  Button,
  Card,
  Checkbox,
  FormControl,
  GridlineGroup,
  Heading,
  Hero,
  Image,
  IconButton,
  InlineLink,
  Prose,
  Stack,
  Text,
  TextInput,
  Token,
  useTheme,
} from '../../../..'
import {countries, PhoneInput} from '../../shared/PhoneInput/PhoneInput'
import {ResourceBackLink} from '../../shared/ResourceBackLink/ResourceBackLink'
import {SearchableSelector} from '../../shared/SearchableSelector/SearchableSelector'
import aiAtScale from '../EbooksCategoryIndex/fixtures/ai-at-scale.png'
import applicationModernization from '../EbooksCategoryIndex/fixtures/application-modernization.png'
import whitepaperEvaluation from './fixtures/whitepaper-evaluation.svg'
import styles from './ResourceDetailPage.module.css'

const backHref = 'iframe.html?id=recipes-github-resources-category-index--ebooks-and-whitepapers&viewMode=story'

type ResourceDetailPageProps = {
  resourceType: 'ebook' | 'whitepaper'
}

export function ResourceDetailPage({resourceType}: ResourceDetailPageProps) {
  const {t, i18n} = useTranslation(['GitHubResourcesEbookDetail', 'GitHubResources'])
  const {colorMode} = useTheme()
  const isWhitepaper = resourceType === 'whitepaper'
  const resourceUrl = isWhitepaper
    ? 'https://github.com/resources/whitepapers/ai-assisted-development'
    : 'https://github.com/resources/whitepapers/ai-driven-application-modernization'
  const formHeadingId = useId()
  const resourcesHeadingId = useId()
  const phoneId = useId()
  const countryId = useId()
  const countryLabelId = useId()
  const countryValueId = useId()
  const [selectedCountry, setSelectedCountry] = useState('')
  const [copyStatus, setCopyStatus] = useState<'copied' | 'copyError' | null>(null)
  const formPanelRef = useRef<HTMLDivElement>(null)
  const [formPanelFitsViewport, setFormPanelFitsViewport] = useState(false)
  const publicationDate = new Intl.DateTimeFormat(i18n.language, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date('2026-02-10T00:00:00Z'))

  useEffect(() => {
    const formPanel = formPanelRef.current
    if (!formPanel) return

    const updateFit = () =>
      setFormPanelFitsViewport(formPanel.getBoundingClientRect().height <= document.documentElement.clientHeight)
    const resizeObserver = new ResizeObserver(updateFit)

    resizeObserver.observe(formPanel, {box: 'border-box'})
    // eslint-disable-next-line github/prefer-observers -- ResizeObserver cannot observe viewport height changes.
    window.addEventListener('resize', updateFit)
    updateFit()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateFit)
    }
  }, [])

  useEffect(() => {
    if (copyStatus !== 'copied') return
    const timeout = window.setTimeout(() => setCopyStatus(null), 2000)
    return () => window.clearTimeout(timeout)
  }, [copyStatus])

  const handleCopyLink = async () => {
    // Clear first so repeat copies change the live region text and are announced again.
    setCopyStatus(null)
    try {
      await navigator.clipboard.writeText(resourceUrl)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('copyError')
    }
  }

  return (
    <Box className={styles.page} backgroundColor="default">
      <ResourceBackLink href={backHref} navigationLabel={t('GitHubResources:navigation')}>
        {t('GitHubResources:heading')}
      </ResourceBackLink>

      <main>
        <Hero
          variant="gridline"
          align={isWhitepaper ? 'center' : 'start'}
          className={clsx(styles.hero, isWhitepaper && styles.whitepaperHero)}
          enableAnimation
        >
          <Hero.Label className={styles.heroLabel}>
            {t(isWhitepaper ? 'GitHubResources:whitepaper' : 'GitHubResources:ebook')}
          </Hero.Label>
          <Hero.Heading size="2" textWrap="wrap" className={styles.heroHeading}>
            {t(isWhitepaper ? 'whitepaperHeading' : 'GitHubResources:modernizationHeading')}
          </Hero.Heading>
          <Hero.Description className={styles.metadata}>
            {!isWhitepaper && (
              <Token variant="outline" className={styles.token}>
                {t('GitHubResources:new')}
              </Token>
            )}
            <time dateTime="2026-02-10">{publicationDate}</time>
          </Hero.Description>
          <Hero.ButtonGroup className={styles.jumpToFormGroup}>
            <Button
              as="a"
              href={`#${formHeadingId}`}
              variant="secondary"
              trailingVisual={<ArrowDownIcon />}
              block
              className={styles.jumpToForm}
            >
              {t('jumpToForm')}
            </Button>
          </Hero.ButtonGroup>
          {!isWhitepaper && (
            <Hero.Image
              src={applicationModernization}
              alt=""
              position="inline-end"
              padding="none"
              className={styles.heroImage}
              // Opts the cover out of the Hero's slide-in; the text still animates.
              animate={undefined}
            />
          )}
        </Hero>

        <Box borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
          <div className={clsx(styles.container, styles.content)}>
            <Stack direction="vertical" gap="none" padding="none" className={styles.article}>
              <Stack direction="vertical" gap={40} padding="none" className={styles.body}>
                <Stack direction="vertical" gap={28} padding="none">
                  <Text as="p" size="600" className={styles.lead}>
                    {t(isWhitepaper ? 'whitepaperLead' : 'ebookLead')}
                  </Text>
                  <Prose
                    variant="editorial"
                    enableFullWidth
                    html={t(isWhitepaper ? 'whitepaperBodyIntro' : 'ebookBody')}
                    className={styles.prose}
                  />
                </Stack>
                {isWhitepaper && (
                  <>
                    <figure className={styles.whitepaperFigure} aria-label={t('whitepaperFigureAlt')}>
                      <Box
                        backgroundColor="subtle"
                        borderColor="subtle"
                        borderWidth="thin"
                        borderStyle="solid"
                        borderRadius="medium"
                        padding={8}
                      >
                        <Image
                          src={whitepaperEvaluation}
                          alt=""
                          className={styles.whitepaperFigureImage}
                          borderRadius="small"
                        />
                      </Box>
                    </figure>
                    <Prose
                      variant="editorial"
                      enableFullWidth
                      html={t('whitepaperBodyNotes')}
                      className={styles.prose}
                    />
                  </>
                )}
              </Stack>
              <Stack
                direction={{narrow: 'vertical', wide: 'horizontal'}}
                alignItems={{narrow: 'flex-start', wide: 'center'}}
                justifyContent="space-between"
                gap={{narrow: 40, wide: 24}}
                padding="none"
                className={styles.articleFooter}
              >
                <Stack direction="horizontal" alignItems="center" flexWrap="wrap" gap={16} padding="none">
                  <Text size="200" weight="medium">
                    {t('tags')}
                  </Text>
                  <Stack direction="horizontal" flexWrap="wrap" gap={12} padding="none">
                    {['ai', 'devops', 'innersource'].map(topic => (
                      <Token key={topic} as="a" href="#" className={styles.token}>
                        {t(`GitHubResources:${topic}`)}
                      </Token>
                    ))}
                  </Stack>
                </Stack>
                <Stack direction="horizontal" alignItems="center" gap={8} padding="none">
                  <Text size="200" weight="medium">
                    {t('share')}
                  </Text>
                  <IconButton
                    icon={copyStatus === 'copied' ? <CheckIcon className={styles.copiedIcon} /> : LinkIcon}
                    aria-label={t('copyLink')}
                    variant="invisible"
                    size="small"
                    onClick={handleCopyLink}
                  />
                  <IconButton
                    as="a"
                    icon={
                      <svg viewBox="0 0 15.3 15.4" fill="currentColor" aria-hidden="true" focusable="false">
                        <path d="M14.5 0H.8a.88.88 0 0 0-.8.9v13.6a.88.88 0 0 0 .8.9h7.3v-6h-2V7.1h2V5.4a2.87 2.87 0 0 1 2.5-3.1h.5a10.87 10.87 0 0 1 1.8.1v2.1h-1.3c-1 0-1.1.5-1.1 1.1v1.5h2.3l-.3 2.3h-2v5.9h3.9a.88.88 0 0 0 .9-.8V.8a.86.86 0 0 0-.8-.8z" />
                      </svg>
                    }
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(resourceUrl)}`}
                    aria-label={t('shareOn', {network: 'Facebook'})}
                    target="_blank"
                    rel="noreferrer"
                    variant="invisible"
                    size="small"
                  />
                  <IconButton
                    as="a"
                    icon={
                      <svg viewBox="0 0 1200 1227" fill="currentColor" aria-hidden="true" focusable="false">
                        <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z" />
                      </svg>
                    }
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(resourceUrl)}`}
                    aria-label={t('shareOn', {network: 'X'})}
                    target="_blank"
                    rel="noreferrer"
                    variant="invisible"
                    size="small"
                  />
                  <IconButton
                    as="a"
                    icon={
                      <svg viewBox="0 0 19 18" fill="currentColor" aria-hidden="true" focusable="false">
                        <path d="M3.94 2A2 2 0 1 1 2 0a2 2 0 0 1 1.94 2zM4 5.48H0V18h4zm6.32 0H6.34V18h3.94v-6.57c0-3.66 4.77-4 4.77 0V18H19v-7.93c0-6.17-7.06-5.94-8.72-2.91z" />
                      </svg>
                    }
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(resourceUrl)}`}
                    aria-label={t('shareOn', {network: 'LinkedIn'})}
                    target="_blank"
                    rel="noreferrer"
                    variant="invisible"
                    size="small"
                  />
                  <span role="status" className="visually-hidden">
                    {copyStatus && t(copyStatus)}
                  </span>
                </Stack>
              </Stack>
            </Stack>

            <Box backgroundColor="subtle" className={styles.formColumn}>
              <div
                ref={formPanelRef}
                className={clsx(styles.formPanel, formPanelFitsViewport && styles.stickyFormPanel)}
              >
                <Heading as="h2" size="6" id={formHeadingId} tabIndex={-1} className={styles.formHeading}>
                  {t(isWhitepaper ? 'getAnalysis' : 'getEbook')}
                </Heading>
                <form
                  aria-labelledby={formHeadingId}
                  onSubmit={event => event.preventDefault()}
                  className={styles.form}
                >
                  <Stack direction="vertical" gap={16} padding="none">
                    {[
                      {
                        key: 'firstName',
                        autoComplete: 'given-name',
                      },
                      {
                        key: 'lastName',
                        autoComplete: 'family-name',
                      },
                      {
                        key: 'workEmail',
                        autoComplete: 'email',
                        type: 'email' as const,
                        placeholder: 'your.name@example.com',
                      },
                      {
                        key: 'jobTitle',
                        autoComplete: 'organization-title',
                        placeholder: t('jobTitlePlaceholder'),
                      },
                      {
                        key: 'company',
                        autoComplete: 'organization',
                      },
                    ].map(field => (
                      <FormControl key={field.key} required fullWidth>
                        <FormControl.Label className={styles.fieldLabel}>{t(field.key)}</FormControl.Label>
                        <TextInput
                          name={field.key}
                          autoComplete={field.autoComplete}
                          type={field.type || 'text'}
                          placeholder={field.placeholder}
                          className={styles.input}
                        />
                      </FormControl>
                    ))}
                    <FormControl id={countryId} required fullWidth>
                      <FormControl.Label id={countryLabelId} className={styles.fieldLabel}>
                        {t('country')}
                      </FormControl.Label>
                      <SearchableSelector
                        id={countryId}
                        aria-labelledby={`${countryLabelId} ${countryValueId}`}
                        options={countries}
                        value={selectedCountry}
                        onChange={setSelectedCountry}
                        searchLabel={t('searchCountries')}
                      >
                        <span id={countryValueId}>
                          {countries.find(({value}) => value === selectedCountry)?.label ?? t('chooseCountry')}
                        </span>
                      </SearchableSelector>
                    </FormControl>
                    <FormControl id={phoneId} fullWidth>
                      <FormControl.Label className={styles.fieldLabel}>{t('phone')}</FormControl.Label>
                      <PhoneInput
                        id={phoneId}
                        name="phone"
                        autoComplete="tel-national"
                        placeholder="555 555 5555"
                        countryLabel={t('selectPhoneCountry')}
                        searchLabel={t('searchCountryPlaceholder')}
                      />
                    </FormControl>
                  </Stack>
                  <FormControl fullWidth className={styles.consentControl}>
                    <FormControl.Label>
                      <Text size="200" weight="normal" className={styles.consent}>
                        <Trans
                          t={t}
                          i18nKey="consent"
                          components={{
                            privacy: (
                              <InlineLink href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" />
                            ),
                          }}
                        />
                      </Text>
                    </FormControl.Label>
                    <Checkbox name="marketingConsent" defaultChecked />
                  </FormControl>
                  <Stack
                    direction="vertical"
                    alignItems="center"
                    justifyContent="center"
                    gap={12}
                    padding={12}
                    className={clsx(styles.captcha, colorMode === 'dark' && styles.captchaDark)}
                  >
                    <CheckIcon size={48} aria-hidden="true" />
                    <Text size="100" variant="muted" align="center">
                      {t('captchaPlaceholder')}
                    </Text>
                  </Stack>
                  <Button variant="primary" type="submit" block>
                    {t('submit')}
                  </Button>
                </form>
              </div>
            </Box>
          </div>
        </Box>

        <section aria-labelledby={resourcesHeadingId}>
          <AnimationProvider runOnce>
            <Box className={styles.resourcesIntro}>
              <Heading as="h2" size="3" id={resourcesHeadingId}>
                {t('explore')}
              </Heading>
            </Box>
            <Box borderBlockStartWidth="thin" borderBlockEndWidth="thin" borderColor="muted" borderStyle="solid">
              <div className={clsx(styles.container, styles.related)}>
                <GridlineGroup fullWidth outerBorder="inline">
                  <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
                    <Box animate="slide-in-up">
                      <Card
                        href="https://resources.github.com/ai/"
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={aiAtScale} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token className={styles.token}>{t('GitHubResources:ebook')}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap" className={styles.cardHeading}>
                          {t('GitHubResources:scaleHeading')}
                        </Card.Heading>
                      </Card>
                    </Box>
                  </GridlineGroup.Item>
                  <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
                    <Box animate="slide-in-up">
                      <Card
                        href="https://github.com/customer-stories/astrazeneca"
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={applicationModernization} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token className={styles.token}>{t('GitHubResources:whitepaper')}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap" className={styles.cardHeading}>
                          {t('GitHubResources:astrazenecaHeading')}
                        </Card.Heading>
                      </Card>
                    </Box>
                  </GridlineGroup.Item>
                  <GridlineGroup.Item span={{xsmall: 12, large: 4}}>
                    <Box animate="slide-in-up">
                      <Card
                        href="https://github.com/customer-stories/cathay-pacific"
                        variant="minimal"
                        fullWidth
                        ctaText={t('GitHubResources:readMore')}
                        className={styles.card}
                      >
                        <Card.Image src={aiAtScale} alt="" aspectRatio="custom" />
                        <Card.Tokens className={styles.cardTokens}>
                          <Token className={styles.token}>{t('GitHubResources:ebook')}</Token>
                        </Card.Tokens>
                        <Card.Heading as="h3" textWrap="wrap" className={styles.cardHeading}>
                          {t('GitHubResources:cathayHeading')}
                        </Card.Heading>
                      </Card>
                    </Box>
                  </GridlineGroup.Item>
                </GridlineGroup>
              </div>
            </Box>
          </AnimationProvider>
        </section>
      </main>
    </Box>
  )
}
