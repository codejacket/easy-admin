import { find } from 'lodash-es'
import { userList } from '../data'
import { verifyToken } from './jwt'

export function getUser(headers) {
  let { username, nickname } = verifyToken(headers.authorization.replace('Bearer ', ''))
  return find(userList, { username, nickname })
}
