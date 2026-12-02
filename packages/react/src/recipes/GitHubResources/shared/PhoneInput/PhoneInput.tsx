/**
 * IMPORTANT: This is a temporary, visual-only recreation of
 * https://gh.io/storybook/?path=/story/others-mkt-swp-contentful-contentfulform-phoneinputwithcountrysearch--default
 * For demo purposes only, with fixed sample countries.
 * Use the existing dotcom component for production country and localization support.
 */
import React, {useState} from 'react'

import {SearchableSelector} from '../SearchableSelector/SearchableSelector'
import styles from './PhoneInput.module.css'

export const countries = [
  {
    value: 'AU',
    label: 'Australia',
    callingCode: '61',
  },
  {
    value: 'BR',
    label: 'Brazil',
    callingCode: '55',
  },
  {
    value: 'CA',
    label: 'Canada',
    callingCode: '1',
  },
  {
    value: 'FR',
    label: 'France',
    callingCode: '33',
  },
  {
    value: 'DE',
    label: 'Germany',
    callingCode: '49',
  },
  {
    value: 'IN',
    label: 'India',
    callingCode: '91',
  },
  {
    value: 'JP',
    label: 'Japan',
    callingCode: '81',
  },
  {
    value: 'MX',
    label: 'Mexico',
    callingCode: '52',
  },
  {
    value: 'ES',
    label: 'Spain',
    callingCode: '34',
  },
  {
    value: 'GB',
    label: 'United Kingdom',
    callingCode: '44',
  },
  {
    value: 'US',
    label: 'United States',
    callingCode: '1',
  },
]

type PhoneInputProps = React.ComponentPropsWithoutRef<'input'> & {
  countryLabel: string
  searchLabel: string
}

export function PhoneInput({countryLabel, searchLabel, ...inputProps}: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState('US')
  const country = countries.find(({value}) => value === selectedCountry) ?? countries[0]

  return (
    <div className={styles.field}>
      <SearchableSelector
        className={styles.country}
        dropdownClassName={styles.dropdown}
        aria-label={`${countryLabel}: ${country.label} +${country.callingCode}`}
        options={countries.map(option => ({...option, description: `(+${option.callingCode})`}))}
        value={selectedCountry}
        onChange={setSelectedCountry}
        searchLabel={searchLabel}
      >
        {country.value} +{country.callingCode}
      </SearchableSelector>
      <input type="tel" className={styles.input} {...inputProps} />
    </div>
  )
}
