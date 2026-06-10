import { Address, contactOwner } from '../schema/facility.schemas'

export interface updateFacilityInforReqBody {
  facility_name: string
  address: Address
  description: string
  contact_owner: contactOwner
}

export interface CreateFacilityReqBod {
  facility_name: string
  address: Address
  description: string
  contact_owner: contactOwner
}
export interface FindFacilityByNameReqBod {
  facility_name: string
}
