// React Native fornece componentes visuais e APIs nativas usadas na tela.
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  /* HEADER */

  header: {
    width: '100%',
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 14,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 3,
  },

  logo: {
    width: 50,
    height: 50,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  /* TITULO */
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 25,
  },

  subtitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 5,
    marginBottom: 25,
  },

  /* TEXTO */

  description: {
    marginTop: 12,

    fontSize: 16,
    lineHeight: 24,

    color: '#444',

    width: '90%',
  },

  /* PESQUISA */

  searchContainer: {
    marginTop: 15,

    width: '100%',
    height: 52,

    backgroundColor: '#FFFFFF',

    borderRadius: 30,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 18,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,

    elevation: 2,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },

  searchButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* BOTÃO */

  button: {
    marginTop: 20,

    alignSelf: 'center',

    width: 140,
    height: 42,

    backgroundColor: '#F58634',

    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',

    elevation: 2,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  /* TÍTULO */

  sectionTitle: {
    marginTop: 35,
    marginBottom: 20,

    fontSize: 22,
    fontWeight: '700',

    color: '#111',
  },

  /* ICONES */
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  card: {
    width: '30%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 25,
    alignItems: 'center',
    marginBottom: 15,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 3,
  },

  cardText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },


  /* BOTÕES DO CABEÇALHO */

  loginButton: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#F58634',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loginButtonText: {
    color: '#F58634',
    fontSize: 14,
    fontWeight: '600',
  },

  registerButton: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#F58634',
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: 130,
  },

  profileButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },

  /* CARTÃO PARA PROFISSIONAIS */

  providerBanner: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },

  providerBannerIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F58634',
    alignItems: 'center',
    justifyContent: 'center',
  },

  providerBannerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
  },

  providerBannerText: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },


});


export default styles;
