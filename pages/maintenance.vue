<template>
  <div class="content">
    <div class="maintenance">
      <h1>Maintenance Mode</h1>
      <p>We'll back soon !</p>
    </div>
  </div>
</template>
<script>
export default {
  name: 'MaintenancePage',
  layout: 'blank',
}
</script>
<style lang="css" scoped>
.maintenance h1 {
  font-size: 190%;
  color: red;
  text-align: center;
  font-family: 'Noe Display Medium', sans-serif;
}

.maintenance p {
  font-size: 100%;
  color: black;
  text-align: center;
  font-family: 'Noe Display Medium', sans-serif;
}

.maintenance {
  height: 200px;
  position: absolute;
  left: 50%;
  top: 50%;
  margin-left: -150px;
  fill: #d6336c;
}

.content {
  height: 100%;
  width: 100%;
}
</style>
