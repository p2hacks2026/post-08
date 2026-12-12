import { Paper } from '@mui/material'
import { styled } from '@mui/material/styles'

// テーマの値を参照するので、tokens.js を直せば反映される
export const CardPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: theme.custom.tokens.color.paper,
  border: `1px solid ${theme.custom.tokens.color.line}`,
  boxShadow: theme.custom.tokens.shadow.card,
}))