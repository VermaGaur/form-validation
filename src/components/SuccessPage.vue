<template>
  <div class="container mt-5">
    <div class="card p-4 shadow">

      <h5 class="mb-4 fw-bold">Organization Information</h5>

      <div class="row mb-2">
        <div class="col-4 text-muted">Title</div>
        <div class="col-8">{{ data.title }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">Email</div>
        <div class="col-8">{{ data.email }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">Website</div>
        <div class="col-8">{{ data.website }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">Phone</div>
        <div class="col-8">{{ data.phone }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">Address Line1</div>
        <div class="col-8">{{ data.address1 }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">Address Line2</div>
        <div class="col-8">{{ data.address2 }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">City</div>
        <div class="col-8">{{ data.city }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">State</div>
        <div class="col-8">{{ data.state }}</div>
      </div>

      <div class="row mb-2">
        <div class="col-4 text-muted">Zipcode</div>
        <div class="col-8">{{ data.zip }}</div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "SuccessPage",
  computed: {
    data() {
      return this.$route.query ;
    }
  }
}
</script>
<style>
.card {
  border-radius: 10px;
}

.text-muted {
  font-weight: 500;
}
</style>