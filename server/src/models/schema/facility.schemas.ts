import { ObjectId } from 'mongodb'

export interface Address {
  street: string
  ward: string
  district: string
  city: string
  country: string
  zipcode?: string
}
export interface contactOwner {
  name: string
  phone_number: string
}
interface FacilityType {
  _id?: ObjectId
  facility_name: string
  address: Address
  description: string
  contact_owner: contactOwner
  created_at?: Date
  updated_at?: Date
}

export default class Facility {
  _id?: ObjectId
  facility_name: string
  address: Address
  description: string
  contact_owner: contactOwner
  created_at: Date
  updated_at: Date

  constructor(facility: FacilityType) {
    const now = new Date()
    this._id = facility._id || new ObjectId()
    this.facility_name = facility.facility_name || ''
    this.address =
      facility.address || ({ street: '', ward: '', district: '', city: '', country: '', zipcode: '' } as Address)
    this.description = facility.description || ''
    this.contact_owner = facility.contact_owner || ({ name: '', phone_number: '' } as contactOwner)
    this.created_at = facility.created_at || now
    this.updated_at = facility.updated_at || now
  }
}
