import { cloneDeep } from 'lodash-es'
import { ref } from 'vue'

export interface CaptchaProps<CaptchaData, VerifyData extends { uuid: string }> {
  getData: () => Promise<CaptchaData>
  verify: (verifyData: VerifyData) => Promise<void>
}

export function useCaptcha<CaptchaData, VerifyData extends { uuid: string }>(props: CaptchaProps<CaptchaData, VerifyData>, initData?: CaptchaData) {
  // 正在加载
  const loading = ref<boolean>(true)
  // 正在验证
  const verifying = ref<boolean>(false)
  // 验证结果 { undefined: 未验证，true: 验证通过，false: 验证失败 }
  const result = ref<boolean | undefined>(void 0)
  // 验证码数据
  const data = ref<CaptchaData>(cloneDeep(initData) as any)

  async function getData() {
    loading.value = true
    data.value = await props.getData()
    loading.value = false
    result.value = void 0
  }

  async function validateData(verifyData: VerifyData) {
    if (result.value === void 0) {
      verifying.value = true
      try {
        await props.verify(verifyData)
        verifying.value = false
        return result.value = true
      } catch {
        verifying.value = false
        return result.value = false
      }
    }
  }

  function resetData() {
    loading.value = true
    verifying.value = false
    result.value = void 0
    data.value = cloneDeep(initData) as any
  }

  return {
    loading,
    verifying,
    result,
    data,
    getData,
    validateData,
    resetData
  }
}