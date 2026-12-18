import React, {useEffect, useId, useRef, useState} from 'react'
import type {Meta, StoryObj} from '@storybook/react'
import {INITIAL_VIEWPORTS} from 'storybook/viewport'
import {ArrowDownIcon, CheckIcon, CodeOfConductIcon, GlobeIcon, NorthStarIcon, StopIcon} from '@primer/octicons-react'
import {Trans, useTranslation} from 'react-i18next'
import {clsx} from 'clsx'

import {
  AnimationProvider,
  Box,
  Button,
  Checkbox,
  FormControl,
  GridlineGroup,
  Hero,
  Icon,
  Image,
  InlineLink,
  LogoSuite,
  MinimalFooter,
  Select,
  Stack,
  SubdomainNavBar,
  Text,
  Textarea,
  TextInput,
} from '../..'
import brandDividerWide from '../../fixtures/images/brand-divider-copilot-wide.png'
import {countries, PhoneInput} from '../GitHubResources/shared/PhoneInput/PhoneInput'
import {SearchableSelector} from '../GitHubResources/shared/SearchableSelector/SearchableSelector'
import {logos} from '../../LogoSuite/LogoSuite.fixtures'
import styles from './ContactForm.module.css'

const meta = {
  title: 'Recipes/Contact form',
  parameters: {
    layout: 'fullscreen',
    viewport: {viewports: INITIAL_VIEWPORTS},
  },
} satisfies Meta

export default meta

export const Default: StoryObj = {
  render: function ContactForm() {
    const {t} = useTranslation('ContactForm')
    const introPanelRef = useRef<HTMLDivElement>(null)
    const [introPanelFitsViewport, setIntroPanelFitsViewport] = useState(false)
    const formId = useId()
    const fieldIdPrefix = useId()
    const getFieldId = (key: string) => `${fieldIdPrefix}-${key}`
    const phoneId = useId()
    const countryId = useId()
    const countryLabelId = useId()
    const countryValueId = useId()
    const [country, setCountry] = useState('US')
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [submitted, setSubmitted] = useState(false)
    const errorKeys = Object.keys(errors)
    const selectedCountry = countries.find(({value}) => value === country)

    useEffect(() => {
      const introPanel = introPanelRef.current
      if (!introPanel) return

      const updateFit = () =>
        setIntroPanelFitsViewport(introPanel.getBoundingClientRect().height <= document.documentElement.clientHeight)
      const resizeObserver = new ResizeObserver(updateFit)

      resizeObserver.observe(introPanel, {box: 'border-box'})
      // eslint-disable-next-line github/prefer-observers -- ResizeObserver cannot observe viewport height changes.
      window.addEventListener('resize', updateFit)
      updateFit()

      return () => {
        resizeObserver.disconnect()
        window.removeEventListener('resize', updateFit)
      }
    }, [])

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
      event.preventDefault()
      const nextErrors: Record<string, string> = {}

      for (const input of Array.from(event.currentTarget.elements)) {
        if (input instanceof HTMLInputElement && input.required && !input.validity.valid) {
          nextErrors[input.name] = input.type === 'email' ? 'invalidEmail' : 'fieldRequired'
        }
      }

      setErrors(nextErrors)
      setSubmitted(Object.keys(nextErrors).length === 0)
    }

    return (
      <Box backgroundColor="default">
        <SubdomainNavBar
          title=""
          variant="featured"
          fixed={false}
          className={styles.nav}
          menuLabels={{
            menuLabel: t('menuLabel'),
            closeLabel: t('closeLabel'),
            overflowMenuLabel: t('overflowMenuLabel'),
          }}
        >
          <SubdomainNavBar.Link href="https://github.com/why-github">{t('whyGitHub')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Link href="https://github.com/features">{t('products')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Link href="https://github.com/solutions">{t('solutions')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Link href="https://resources.github.com/">{t('resources')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Link href="https://github.com/open-source">{t('openSource')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Link href="https://github.com/enterprise">{t('enterpriseNav')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Link href="https://github.com/pricing">{t('pricing')}</SubdomainNavBar.Link>
          <SubdomainNavBar.Search
            placeholder={t('search')}
            labels={{
              searchLabel: t('search'),
              closeLabel: t('closeLabel'),
              resultsLabel: t('searchResultsGroupLabel'),
              searchResultsLabel: t('searchResultsLabel'),
              formatSearchWithTitle: title => t('searchWithTitle', {title}),
              formatSearchTrigger: placeholder => placeholder,
              formatResultsHeading: searchTerm => t('searchResultsHeading', {searchTerm}),
              formatResultsLabel: searchTerm => t('searchResultsFor', {searchTerm}),
              formatSuggestions: count => t('searchSuggestions', {count}),
            }}
            keyboardShortcut="Command+k"
            shortcutLabel="⌘K"
            searchTerm=""
            searchResults={[]}
            onSubmit={event => event.preventDefault()}
            onChange={() => undefined}
          />
          <SubdomainNavBar.SecondaryAction href="https://github.com/login">
            {t('signIn')}
          </SubdomainNavBar.SecondaryAction>
          <SubdomainNavBar.PrimaryAction href="https://github.com/signup">{t('signUp')}</SubdomainNavBar.PrimaryAction>
        </SubdomainNavBar>
        <main className={styles.layout}>
          <div className={styles.intro}>
            <div ref={introPanelRef} className={clsx(introPanelFitsViewport && styles.stickyIntroPanel)}>
              <Stack direction="vertical" gap={32} padding="none" className={styles.title}>
                <Hero variant="gridline" enableAnimation className={styles.hero}>
                  <Hero.Heading size="2" textWrap="wrap" className={styles.heading}>
                    {t('heading')}
                  </Hero.Heading>
                </Hero>
                <Button
                  as="a"
                  href={`#${formId}`}
                  target="_self"
                  variant="secondary"
                  trailingVisual={<ArrowDownIcon />}
                  className={styles.jump}
                >
                  {t('form')}
                </Button>
              </Stack>
              <AnimationProvider animationTrigger="immediate" initialDelay={600} runOnce>
                <GridlineGroup role="list" outerBorder="none" fullWidth className={styles.benefits}>
                  <GridlineGroup.Item role="listitem">
                    <Box className={styles.benefitContent}>
                      <Icon
                        icon={NorthStarIcon}
                        size={28}
                        color="green"
                        hasBackground
                        aria-hidden="true"
                        className={styles.benefitIcon}
                      />
                      <Text as="p" variant="muted" animate="slide-in-left">
                        <Trans t={t} i18nKey="plans" components={{lead: <Text as="span" />}} />
                      </Text>
                    </Box>
                  </GridlineGroup.Item>
                  <GridlineGroup.Item role="listitem">
                    <Box className={styles.benefitContent}>
                      <Icon
                        icon={GlobeIcon}
                        size={28}
                        color="green"
                        hasBackground
                        aria-hidden="true"
                        className={styles.benefitIcon}
                      />
                      <Text as="p" variant="muted" animate="slide-in-left">
                        <Trans t={t} i18nKey="teams" components={{lead: <Text as="span" />}} />
                      </Text>
                    </Box>
                  </GridlineGroup.Item>
                  <GridlineGroup.Item role="listitem">
                    <Box className={styles.benefitContent}>
                      <Icon
                        icon={CodeOfConductIcon}
                        size={28}
                        color="green"
                        hasBackground
                        aria-hidden="true"
                        className={styles.benefitIcon}
                      />
                      <Text as="p" variant="muted" animate="slide-in-left">
                        <Trans t={t} i18nKey="trial" components={{lead: <Text as="span" />}} />
                      </Text>
                    </Box>
                  </GridlineGroup.Item>
                </GridlineGroup>
              </AnimationProvider>
              <div className={styles.support}>
                <Text as="p" variant="muted">
                  <Trans
                    t={t}
                    i18nKey="support"
                    components={{support: <InlineLink href="https://support.github.com/contact/enterprise" />}}
                  />
                </Text>
              </div>
            </div>
          </div>
          <LogoSuite variant="gridline" className={styles.partners}>
            <LogoSuite.Heading as="h2">{t('partners')}</LogoSuite.Heading>
            <LogoSuite.Logobar marquee={process.env.NODE_ENV !== 'test'}>{logos.slice(0, 6)}</LogoSuite.Logobar>
          </LogoSuite>
          <form
            id={formId}
            tabIndex={-1}
            aria-label={t('form')}
            className={styles.form}
            noValidate
            onChange={() => setSubmitted(false)}
            onSubmit={handleSubmit}
          >
            <Text as="p" variant="muted" className={styles.required}>
              <span className={styles.asterisk} aria-hidden="true">
                *
              </span>{' '}
              {t('required')}
            </Text>
            <div className={styles.fields}>
              <FormControl
                id={getFieldId('firstName')}
                required
                fullWidth
                validationStatus={errors.firstName ? 'error' : undefined}
              >
                <FormControl.Label>{t('firstName')}</FormControl.Label>
                <TextInput name="firstName" type="text" autoComplete="given-name" />
                {errors.firstName && <FormControl.Validation>{t(errors.firstName)}</FormControl.Validation>}
              </FormControl>
              <FormControl
                id={getFieldId('lastName')}
                required
                fullWidth
                validationStatus={errors.lastName ? 'error' : undefined}
              >
                <FormControl.Label>{t('lastName')}</FormControl.Label>
                <TextInput name="lastName" type="text" autoComplete="family-name" />
                {errors.lastName && <FormControl.Validation>{t(errors.lastName)}</FormControl.Validation>}
              </FormControl>
              <FormControl
                id={getFieldId('company')}
                required
                fullWidth
                validationStatus={errors.company ? 'error' : undefined}
              >
                <FormControl.Label>{t('company')}</FormControl.Label>
                <TextInput name="company" type="text" autoComplete="organization" />
                {errors.company && <FormControl.Validation>{t(errors.company)}</FormControl.Validation>}
              </FormControl>
              <FormControl
                id={getFieldId('jobTitle')}
                required
                fullWidth
                validationStatus={errors.jobTitle ? 'error' : undefined}
              >
                <FormControl.Label>{t('jobTitle')}</FormControl.Label>
                <TextInput name="jobTitle" type="text" autoComplete="organization-title" />
                {errors.jobTitle && <FormControl.Validation>{t(errors.jobTitle)}</FormControl.Validation>}
              </FormControl>
              <FormControl
                id={getFieldId('email')}
                required
                fullWidth
                validationStatus={errors.email ? 'error' : undefined}
              >
                <FormControl.Label>{t('email')}</FormControl.Label>
                <TextInput name="email" type="email" autoComplete="email" />
                {errors.email && <FormControl.Validation>{t(errors.email)}</FormControl.Validation>}
              </FormControl>
              <FormControl id={countryId} required fullWidth>
                <FormControl.Label id={countryLabelId}>{t('country')}</FormControl.Label>
                <SearchableSelector
                  id={countryId}
                  aria-labelledby={`${countryLabelId} ${countryValueId}`}
                  options={countries}
                  value={country}
                  onChange={setCountry}
                  searchLabel={t('searchCountries')}
                >
                  <span id={countryValueId}>
                    {selectedCountry && `${selectedCountry.label} (+${selectedCountry.callingCode})`}
                  </span>
                </SearchableSelector>
              </FormControl>
            </div>
            <FormControl fullWidth>
              <FormControl.Label>{t('developers')}</FormControl.Label>
              <Select name="developers" defaultValue="">
                <Select.Option value="">{t('select')}</Select.Option>
                <Select.Option value="1–10">1–10</Select.Option>
                <Select.Option value="11–50">11–50</Select.Option>
                <Select.Option value="51–200">51–200</Select.Option>
                <Select.Option value="201–500">201–500</Select.Option>
                <Select.Option value="501–1,000">501–1,000</Select.Option>
                <Select.Option value="1,001+">1,001+</Select.Option>
              </Select>
            </FormControl>
            <fieldset className={styles.interests}>
              <legend>
                <Text size="100">{t('interests')}</Text>
              </legend>
              <div className={styles.interestOptions}>
                <FormControl>
                  <FormControl.Label>
                    <Text>{t('copilot')}</Text>
                  </FormControl.Label>
                  <Checkbox name="interests" value="copilot" />
                </FormControl>
                <FormControl>
                  <FormControl.Label>
                    <Text>{t('enterprise')}</Text>
                  </FormControl.Label>
                  <Checkbox name="interests" value="enterprise" defaultChecked />
                </FormControl>
                <FormControl>
                  <FormControl.Label>
                    <Text>{t('security')}</Text>
                  </FormControl.Label>
                  <Checkbox name="interests" value="security" />
                </FormControl>
                <FormControl>
                  <FormControl.Label>
                    <Text>{t('customerSupport')}</Text>
                  </FormControl.Label>
                  <Checkbox name="interests" value="customerSupport" />
                </FormControl>
                <FormControl>
                  <FormControl.Label>
                    <Text>{t('other')}</Text>
                  </FormControl.Label>
                  <Checkbox name="interests" value="other" />
                </FormControl>
              </div>
            </fieldset>
            <FormControl id={phoneId} fullWidth>
              <FormControl.Label>{t('phone')}</FormControl.Label>
              <PhoneInput
                id={phoneId}
                name="phone"
                autoComplete="tel-national"
                countryLabel={t('callingCode')}
                searchLabel={t('searchCountries')}
              />
            </FormControl>
            <FormControl fullWidth>
              <FormControl.Label>{t('message')}</FormControl.Label>
              <Textarea name="message" rows={4} resize="vertical" placeholder={t('messagePlaceholder')} />
            </FormControl>
            <FormControl fullWidth>
              <FormControl.Label>
                <Text>
                  <Trans
                    t={t}
                    i18nKey="consent"
                    components={{
                      privacy: (
                        <InlineLink href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" />
                      ),
                    }}
                  />
                </Text>
              </FormControl.Label>
              <Checkbox name="marketingConsent" defaultChecked />
            </FormControl>
            <div className={styles.verification} aria-hidden="true">
              <Icon icon={CheckIcon} size={44} color="green" />
            </div>
            <div className={styles.submit}>
              <Button type="submit" variant="primary" block>
                {t('contact')}
              </Button>
              <div role="status">{submitted && <Text as="p">{t('demoSubmitted')}</Text>}</div>
              {/* Stays mounted so screen readers announce the summary when it appears. */}
              <div role="alert" aria-atomic="true">
                {errorKeys.length > 0 && (
                  <AnimationProvider runOnce>
                    <Box animate="fade-in" marginBlockStart="normal">
                      <Stack
                        direction="horizontal"
                        alignItems="flex-start"
                        gap={16}
                        padding="condensed"
                        className={styles.errorSummary}
                      >
                        <StopIcon size={16} />
                        <div>
                          <Text as="p" size="200" weight="semibold">
                            {t('errorSummary')}
                          </Text>
                          <Text as="p" size="100">
                            {errorKeys.map((key, index) => (
                              <React.Fragment key={key}>
                                {index > 0 && ', '}
                                <InlineLink
                                  href={`#${getFieldId(key)}`}
                                  // Focuses directly, because Storybook's <base target="_parent"> would send the hash to the manager.
                                  onClick={event => {
                                    event.preventDefault()
                                    document.getElementById(getFieldId(key))?.focus()
                                  }}
                                >
                                  {t(key)}
                                </InlineLink>
                              </React.Fragment>
                            ))}
                          </Text>
                        </div>
                      </Stack>
                    </Box>
                  </AnimationProvider>
                )}
              </div>
            </div>
          </form>
        </main>
        <div className={styles.divider}>
          <Image src={brandDividerWide} alt="" />
        </div>
        <MinimalFooter>
          <MinimalFooter.Link href="https://docs.github.com/site-policy/github-terms/github-terms-of-service">
            {t('terms')}
          </MinimalFooter.Link>
        </MinimalFooter>
      </Box>
    )
  },
}

export const Narrow: StoryObj = {
  ...Default,
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false,
    },
  },
}

export const Tablet: StoryObj = {
  ...Default,
  globals: {
    viewport: {
      value: 'ipad',
      isRotated: false,
    },
  },
}
