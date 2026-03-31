<template>
  <div class="container mt-5">
    <H1 style="padding-bottom:20px;">EDIT ORGANIZATION INFORMATION BELOW:</H1>
    <div class="card shadow p-4 ">

      <h5 class="text-muted mb-4 fw-bold">ORGANIZATION INFORMATION</h5>

      <form @submit.prevent="handleSubmit">

        <div class="mb-3">
          <input v-model="form.title" type="text" class="form-control" :class="{ 'is-invalid': errors.title }" placeholder="Title" />
       <div class="invalid-feedback">
  {{ errors.title }}
</div>
        </div>

        <div class="row mb-3">
          <div class="col-md-6">
            <input v-model="form.email" type="email" class="form-control" :class="{ 'is-invalid': errors.email }" placeholder="Email" />
          <div class="invalid-feedback">
  {{ errors.email }}
</div>
        </div>
          <div class="col-md-6">
            <input v-model="form.website" type="text" class="form-control" :class="{ 'is-invalid': errors.website }" placeholder="Website" />
         <div class="invalid-feedback">
  {{ errors.website }}
</div>
        </div>
        </div>

        <div class="row mb-3">
          <div class="col-md-6">
            <input v-model="form.phone" type="text" class="form-control" :class="{ 'is-invalid': errors.phone }" placeholder="Phone" />
         <div class="invalid-feedback">
  {{ errors.phone }}
</div>
        </div>
          <div class="col-md-6">
            <input v-model="form.address1" type="text" class="form-control" placeholder="Address Line1" />
          </div>
        </div>

        <div class="row mb-3">
          <div class="col-md-6">
            <input v-model="form.address2" type="text" class="form-control" placeholder="Address Line2" />
          </div>
          <div class="col-md-6">
            <input v-model="form.city" type="text" class="form-control" placeholder="City" />
          </div>
        </div>


        <div class="row mb-4">
          <div class="col-md-6">
            <input v-model="form.state" type="text" class="form-control" placeholder="State" />
          </div>
          <div class="col-md-6">
            <input v-model="form.zip" type="text" class="form-control" :class="{ 'is-invalid': errors.zip }" placeholder="ZipCode" />
          <div class="invalid-feedback">
  {{ errors.zip }}
</div>
        </div>
        </div>


        <div class="d-flex justify-content-end">
          <button type="button" class="btn btn-light me-3">Cancel</button>
          <button type="submit" class="btn btn-success">Save</button>
        </div>

      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "OrganizationForm",
  data() {
    return {
      form: {
        title: "",
        email: "",
        website: "",
        phone: "",
        address1: "",
        address2: "",
        city: "",
        state: "",
        zip: ""
      },
      errors: {}
    }
  },
  methods: {
     validate() {
      this.errors = {}

      if (!this.form.title) {
        this.errors.title = "Title is required"
      }

      if (!this.form.email) {
        this.errors.email = "Email is required"
      } else if (!this.form.email.includes("@") || !this.form.email.includes(".")) {
        this.errors.email = "Enter a valid email"
      }

    
      if (!this.form.phone) {
        this.errors.phone = "Phone is required"
      }else if (isNaN(this.form.phone)){
         this.errors.phone = "Phone number should contain only numbers"
      }else if(this.form.phone.length!=10){
                 this.errors.phone = "Phone number must be of 10 digits"
      }


      if(!this.form.website){
        this.errors.website="website can't be empty"
      }

      if (!this.form.zip) {
        this.errors.zip = "Zip is required"
      } else if (this.form.zip.length !== 5 ||  isNaN(this.form.zip)) {
        this.errors.zip = "Zip must be 5 digits and should contain only numbers"
      }

      return Object.keys(this.errors).length === 0
    },
   handleSubmit() {
  if (!this.validate()) {
    console.log(this.errors);
    return
  }
  this.$router.push({
    path: '/success',
    query: this.form
  })
}
  }
  }
</script>