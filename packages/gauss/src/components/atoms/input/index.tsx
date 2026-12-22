'use client'

import { Cross } from '@rkr/gauss/components/icons/cross'
import type { ChangeEventHandler, FocusEventHandler, ReactNode } from 'react'
import styles from './index.module.css'

type InputProps = {
  id: string
  label?: string
  leftIcon?: ReactNode
  maxLength?: number
  name: string
  onChange: ChangeEventHandler<HTMLInputElement>
  onCrossClick?: () => void
  onFocus?: FocusEventHandler<HTMLInputElement>
  placeholder: string
  value: string
}

export default function Input({
  id,
  label,
  leftIcon,
  maxLength,
  name,
  onChange,
  onCrossClick,
  onFocus,
  placeholder,
  value,
}: InputProps) {
  return (
    <div className={label ? styles.container : undefined}>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      )}
      <div className={styles.wrapper}>
        {leftIcon}
        <input
          autoComplete="off"
          className={styles.input}
          id={id}
          maxLength={maxLength}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
        />
        {value.length > 0 && onCrossClick && (
          <button
            aria-label="Clear input"
            className={styles.clearIconContainer}
            type="button"
            onClick={onCrossClick}
          >
            <Cross fill="currentColor" height={16} width={16} />
          </button>
        )}
      </div>
    </div>
  )
}
