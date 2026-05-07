import { $t } from '@/locales'
import modal from '@plugins/modal'
import { merge } from 'lodash-es'

export function useTablePage(config, formRef) {
  const conf = reactive(
    merge({}, config, {
      query: {
        data: {},
        show: true,
      },
      table: {
        loading: false,
        columns: [],
        selections: [],
        sort: {},
        data: [],
        rowKey: 'id',
      },
      pagination: {
        currentPage: 1,
        pageSize: 10,
        total: 0,
      },
      modal: {
        open: false,
        type: 'dialog',
        title: '',
        loading: false,
      },
      form: {
        data: {},
        rules: {},
      },
      getList,
      getItem,
      delItems,
      openModal,
      printTable,
      handleConfirm,
      handleSelectionChange,
      handleSortChange,
    }),
  )

  async function getList() {
    conf.table.loading = true
    let { currentPage, pageSize } = conf.pagination
    let { prop, order } = conf.table.sort
    let { list, total } = await conf.api.list({
      query: toRaw(conf.query.data),
      currentPage,
      pageSize,
      sortBy: prop,
      isAsc: order === 'ascending',
    })
    conf.table.data = list
    conf.pagination.total = total
    conf.table.loading = false
  }

  async function getItem(item) {
    conf.modal.loading = true
    let id = item?.[conf.table.rowKey]
    conf.form.data = await conf.api.get(id)
    conf.modal.loading = false
  }

  async function delItems(items, msg) {
    let rowKey = conf.table.rowKey
    let valid = items?.[rowKey] !== undefined || Array.isArray(items)
    let rows = [].concat(valid ? items : conf.table.selections)
    if (rows.length) {
      let ids = rows.map(item => item[rowKey])
      let message = typeof msg === 'function' ? msg(rows) : msg
      try {
        await modal.confirm.warning(message || $t('message.confirmDelete'))
        await conf.api.del(ids)
        await getList()
        modal.message.success($t('message.deleteSuccess'))
      } catch {}
    } else {
      modal.message.warning($t('message.selectDeleteItems'))
    }
  }

  async function openModal(item, type = 'add') {
    conf.modal.open = true
    conf.modal.loading = true
    formRef?.value?.resetFields?.()
    if (type === 'update') {
      await getItem(item)
    }
    conf.modal.loading = false
  }

  async function printTable() {}

  function handleConfirm() {
    return formRef.value?.validate?.(async valid => {
      if (valid) {
        let rowKey = conf.table.rowKey
        let action = conf.form[rowKey] ? 'update' : 'add'
        await conf.api[action]?.(conf.form.data)
        modal.message.success($t(`message.${action}Success`))
        await getList()
      }
    })
  }

  function handleSelectionChange(selections) {
    conf.table.selections = selections
  }

  function handleSortChange(sort) {
    conf.table.sort = sort
    getList()
  }

  getList()
  return conf
}
