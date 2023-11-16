import _ from 'lodash'
import Select from 'react-select'
import React from 'react'
import { useBreakpoint } from '../../../hooks/use-breakpoints'
import { useLocale } from '../../../hooks/use-locale'

const SelectComponent = ({
  options,
  placeholder = null,
  label,
  onChange,
  selectedOption,
  dark,
  isClearable,
  defaultValue,
}) => {
  const locale = useLocale()
  const { breakpoint } = useBreakpoint()
  const customStyles = {
    container: (provided) => ({
      ...provided,
      width: '100%',
      backgroundColor: '#fff',
    }),
    indicatorContainer: (provided) => ({
      ...provided,
      backgroundColor: 'transparent',
      border: 'none',

    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: dark ? '#000' : '#454545',
    }),
    svg: (provided) => ({
      ...provided,
      strokeWidth: '0px',
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: 'none',
    }),
    control: (provided) => ({
      ...provided,
      backgroundColor: 'transparent',
      borderRadius: '2px',
      boxShadow: 'none',
      border: '1px solid #dcdcdc',
      fontFamily: '"Inter", sans-serif',
      minHeight: '44px',
      '&:hover': {
        border: '1px solid #dcdcdc',
      },

      '&:focus': {
        border: '1px solid #dcdcdc',
      },
      // none of react-select's styles are passed to <Control />
      width: breakpoint < 720 ? '100%' : 200,
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#454545',
      fontFamily: '"Inter", sans-serif',
      textTransform: 'uppercase',
      fontSize: '12px',
      lineHeight: '27px',
    }),
    menuList: (provided) => ({
      ...provided,
      fontFamily: '"Inter", sans-serif',
      color: '#454545',
      textTransform: 'uppercase',
      fontSize: '12px',
      lineHeight: '27px',
      backgroundColor: '#F8F8F8',
      border: 'none',
      borderRadius: '2px',
      boxShadow: 'none',
    }),
    menu: (provided) => ({
      ...provided,
      boxShadow: 'none',
      backgroundColor: '#F8F8F8',
    }),
    option: (provided, state) => ({
      ...provided,
      color: state.isSelected ? '#A1A1A1' : '#454545',
      backgroundColor: 'transparent',
      '&:hover': {
        color: '#A38A68',
        backgroundColor: 'transparent',
      },
      cursor: 'pointer',
    }),
    input: (provided) => ({
      ...provided,
      fontFamily: '"Inter", sans-serif',
      color: '#454545',
      textTransform: 'uppercase',
      fontSize: '12px',
      lineHeight: '27px',
    }),
    placeholder: (provided) => ({
      ...provided,
      fontFamily: '"Inter", sans-serif',
      color: '#454545',
      fontSize: '12px',
      letterSpacing: 0,
      lineHeight: '27px',
      textTransform: 'uppercase',
    }),
  }
  // console.log('option', options)
  // console.log(selectedOption && options.filter((option) => option.value === selectedOption))
  // console.log('selected ', selectedOption)
  return (
    <>
      {label && <span className={`${locale.locale !== 'en' ? 'tag !text-[12px]' : 'tag'} tag tracking-[1.5px] text-text-primary`}>{label}</span>}
      <Select
        styles={customStyles}
        defaultValue={!defaultValue ? _.get(options, '[0].value') : defaultValue}
        value={selectedOption && options.filter((option) => option.value === selectedOption)}
        // value={selectedOption ? options.filter((option) => option.value === selectedOption) : options[0].value }
        options={options}
        placeholder={placeholder ?? _.get(options, '[0].label')}
        onChange={onChange}
        isClearable={isClearable}
      />
    </>
  )
}

export default SelectComponent

SelectComponent.defaultProps = {
  label: null,
  placeholder: 'add your place holder',
  options: [],
  className: 'select__container',
  styles: {},
  isSearchable: false,
  isClearable: false,
  onChange: () => { },
}
