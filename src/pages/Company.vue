<template>
  <v-row no-gutters>
    <v-col cols="12" md="8" sm="12" class="mt-1">
      <v-table fixed-header height="91vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>
              <th class="text-center white--text bg-primary">Company Name</th>
              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in companyList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.companyId == selectedOne.companyId
                    ? '#def3ff'
                    : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">{{ item?.companyName }}</td>

              <td class="text-center">
                <v-btn
                  class="ml-1"
                  small
                  icon
                  color="green"
                  @click="clickEdit(item)"
                  density="compact"
                >
                  <v-icon size="small">mdi-pencil</v-icon></v-btn
                >
                <v-btn
                  class="ml-1"
                  small
                  icon
                  color="red"
                  @click="clickDelete(item)"
                  density="compact"
                >
                  <v-icon size="small">mdi-delete</v-icon></v-btn
                >
              </td>
            </tr>
            <v-divider />
          </tbody>
        </template>
      </v-table>
    </v-col>
    <v-col cols="12" md="4" sm="12" class="d-flex align-center justify-center">
      <v-row class="align-center" no-gutters>
        <v-col class="pa-2">
          <v-card variant="outlined" class="pl-2 pr-2">
            <v-form class="pt-2">
              <v-row no-gutters>
                <v-col cols="12" md="12" class="pt-2">
                  <v-text-field
                    v-model="companyDto.companyName"
                    label="Company Name"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Company Name is required']"
                  />
                </v-col>

                <v-col cols="12" md="12" class="text-right pb-2">
                  <v-btn
                    class="bg-primary mt-2"
                    :disabled="!isFormValid"
                    @click="saveCompany"
                  >
                    {{ saveOrUpdate }}</v-btn
                  >
                </v-col>
              </v-row>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
    <v-dialog v-model="dialogDelete" width="500">
      <v-card>
        <v-card-title class="text-h5 white--text bg-red"> Delete </v-card-title>

        <v-card-text class="text-h6">
          Are you sure to delete({{ selectedOne?.companyName }})?
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn class="black" text @click="dialogDelete = false">
            CANCEL
          </v-btn>
          <v-btn dark class="bg-red" text @click="clickDeleteDialog">
            DELETE
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>

<script>
import companyService from "../service/CompanyService";
export default {
  data: () => ({
    saveOrUpdate: "SAVE",
    selectedOne: {},
    companyDto: {},
    companyList: [],
    dialogDelete: false,
  }),
  props: {},
  mounted: function () {
    this.getCompanyList();
  },
  methods: {
    getCompanyList() {
      companyService
        .getCompanyList()
        .then((response) => {
          this.companyList.splice(0);
          this.companyList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    saveCompany() {
      if (!this.companyDto.companyName) {
        return;
      }

      if (this.saveOrUpdate === "SAVE") {
        companyService
          .addCompany(this.companyDto)
          .then((response) => {
            this.getCompanyList();
            this.companyDto.companyName = "";
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      } else {
        companyService
          .updateCompany(this.companyDto)
          .then((response) => {
            this.getCompanyList();
            this.companyDto.companyName = "";
            this.saveOrUpdate = "SAVE";
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },
    clickEdit(item) {
      this.selectedOne = item;
      this.companyDto = { ...item };
      this.saveOrUpdate = "UPDATE";
    },
    clickDelete(item) {
      this.selectedOne = item;
      this.dialogDelete = true;
    },
    clickDeleteDialog() {
      companyService
        .deleteCompany(this.selectedOne.companyId)
        .then(() => {
          this.dialogDelete = false;
          this.getCompanyList();
          this.selectedOne = {};
        })
        .catch((error) => {
          this.dialogDelete = false;
          this.$swal(
            "Fail!",
            error.response?.data?.message || "Delete Error!",
            "error"
          );
        });
    },
  },
  watch: {},
  components: {},
  computed: {
    isFormValid() {
      return !!this.companyDto.companyName;
    },
  },
};
</script>
<style scoped></style>
