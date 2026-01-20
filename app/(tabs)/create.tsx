import { Input, InputField } from '@/components/ui/input'
import { Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/vstack'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

function CreateScreen() {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
      <VStack space='xs'>
        <Input>
          <InputField placeholder='Title' />
        </Input>
      </VStack>
      <Text>this is text description</Text>
    </SafeAreaView>
  )
}

export default CreateScreen
