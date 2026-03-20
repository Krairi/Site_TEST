import { AppError, toAppError } from './errors';
import { supabase } from './supabase';

export async function callRpc<TResponse>(
  functionName: string,
  params?: Record<string, unknown>
): Promise<TResponse> {
  try {
    const { data, error } = await supabase.schema('app').rpc(functionName, params ?? {});

    if (error) {
      throw new AppError(error.message, {
        code: error.code,
        details: error.details,
      });
    }

    return data as TResponse;
  } catch (error) {
    throw toAppError(error, `RPC call failed: ${functionName}`);
  }
}
