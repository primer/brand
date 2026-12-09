import React, {useId, useState} from 'react'
import {Trans, useTranslation} from 'react-i18next'
import {CheckIcon, StopIcon} from '@primer/octicons-react'
import {clsx} from 'clsx'

import {
  AnimationProvider,
  Box,
  Button,
  Checkbox,
  FormControl,
  Heading,
  InlineLink,
  Stack,
  Text,
  TextInput,
} from '../../../..'
import {countries, PhoneInput} from '../PhoneInput/PhoneInput'
import {SearchableSelector} from '../SearchableSelector/SearchableSelector'
import {useStickySidebar} from '../useStickySidebar'
import styles from './ResourceRegistrationForm.module.css'

export type ResourceRegistrationFormProps = {
  heading: string
  /** Id for the heading, so a hero action can jump to the form. */
  headingId: string
  submitLabel: string
}

/**
 * Lead capture panel shared by GitHub Resources detail pages. Field labels and validation copy
 * come from the `GitHubResourcesEbookDetail` namespace. The panel becomes sticky when it fits the viewport.
 */
export function ResourceRegistrationForm({heading, headingId, submitLabel}: ResourceRegistrationFormProps) {
  const {t} = useTranslation('GitHubResourcesEbookDetail')
  const {ref, fitsViewport} = useStickySidebar<HTMLDivElement>()
  const phoneId = useId()
  const fieldIdPrefix = useId()
  const getFieldId = (key: string) => `${fieldIdPrefix}-${key}`
  const countryId = getFieldId('country')
  const countryLabelId = useId()
  const countryValueId = useId()
  const [selectedCountry, setSelectedCountry] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const errorKeys = Object.keys(errors)
  const textFields = [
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
  ]

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}

    for (const field of textFields) {
      const input = event.currentTarget.elements.namedItem(field.key) as HTMLInputElement
      if (!input.validity.valid) nextErrors[field.key] = field.type === 'email' ? 'invalidEmail' : 'fieldRequired'
    }
    if (!selectedCountry) nextErrors.country = 'countryRequired'

    setErrors(nextErrors)
  }

  return (
    <div className={styles.formPanel}>
      <div ref={ref} className={clsx(styles.panel, fitsViewport && styles.sticky)}>
        <Heading as="h2" size="6" id={headingId} tabIndex={-1} className={styles.formHeading}>
          {heading}
        </Heading>
        <form aria-labelledby={headingId} noValidate onSubmit={handleSubmit} className={styles.form}>
          <Stack direction="vertical" gap={16} padding="none">
            {textFields.map(field => (
              <FormControl
                key={field.key}
                id={getFieldId(field.key)}
                required
                fullWidth
                validationStatus={errors[field.key] ? 'error' : undefined}
              >
                <FormControl.Label className={styles.fieldLabel}>{t(field.key)}</FormControl.Label>
                <TextInput
                  name={field.key}
                  autoComplete={field.autoComplete}
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                  className={styles.input}
                />
                {errors[field.key] && <FormControl.Validation>{t(errors[field.key])}</FormControl.Validation>}
              </FormControl>
            ))}
            <FormControl id={countryId} required fullWidth validationStatus={errors.country ? 'error' : undefined}>
              <FormControl.Label id={countryLabelId} className={styles.fieldLabel}>
                {t('country')}
              </FormControl.Label>
              <SearchableSelector
                id={countryId}
                aria-labelledby={`${countryLabelId} ${countryValueId}`}
                // FormControl only wires its own inputs, so mirror the id it gives FormControl.Validation.
                aria-describedby={errors.country ? `${countryId}-validation` : undefined}
                aria-invalid={errors.country ? true : undefined}
                options={countries}
                value={selectedCountry}
                onChange={setSelectedCountry}
                searchLabel={t('searchCountries')}
              >
                <span id={countryValueId}>
                  {countries.find(({value}) => value === selectedCountry)?.label ?? t('chooseCountry')}
                </span>
              </SearchableSelector>
              {errors.country && <FormControl.Validation>{t(errors.country)}</FormControl.Validation>}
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
            className={styles.captcha}
          >
            <CheckIcon size={48} aria-hidden="true" />
            <Text size="100" variant="muted" align="center">
              {t('captchaPlaceholder')}
            </Text>
          </Stack>
          {/* Groups Submit with the live region so the empty region adds no grid gap. */}
          <div>
            <Button variant="primary" type="submit" block>
              {submitLabel}
            </Button>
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
      </div>
    </div>
  )
}
